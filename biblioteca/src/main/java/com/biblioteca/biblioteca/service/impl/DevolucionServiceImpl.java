package com.biblioteca.biblioteca.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.biblioteca.biblioteca.dto.request.DevolucionRequestDTO;
import com.biblioteca.biblioteca.dto.response.DevolucionResponseDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.DDevolE;
import com.biblioteca.biblioteca.model.DPrestamoE;
import com.biblioteca.biblioteca.model.EjemplarE;
import com.biblioteca.biblioteca.model.MDevolE;
import com.biblioteca.biblioteca.model.MPrestamoE;
import com.biblioteca.biblioteca.repository.DDevolRepo;
import com.biblioteca.biblioteca.repository.DPrestamoRepo;
import com.biblioteca.biblioteca.repository.DatoRepo;
import com.biblioteca.biblioteca.repository.EjemplarRepo;
import com.biblioteca.biblioteca.repository.MDevolRepo;
import com.biblioteca.biblioteca.repository.MPrestamoRepo;
import com.biblioteca.biblioteca.repository.PersonaRepo;
import com.biblioteca.biblioteca.repository.TextoRepo;
import com.biblioteca.biblioteca.service.IDevolucionService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DevolucionServiceImpl implements IDevolucionService {

	private final MDevolRepo mDevolRepo;
	private final DDevolRepo dDevolRepo;
	private final MPrestamoRepo mPrestamoRepo;
	private final DPrestamoRepo dPrestamoRepo;
	private final EjemplarRepo ejemplarRepo;
	private final TextoRepo textoRepo;
	private final DatoRepo datoRepo;
	private final PersonaRepo personaRepo;

	private static final int TAMANIO_PAGINA = 10;

	@Override
	public PaginaResponseDTO<DevolucionResponseDTO> listar(LocalDate fechaIni, LocalDate fechaFin, String estudiante,
			Integer estado, int pagina) {
		String filtroEst = (estudiante == null || estudiante.isBlank()) ? null : estudiante.trim();
		Page<MDevolE> page = mDevolRepo.buscar(fechaIni, fechaFin, filtroEst, estado,
				PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));

		return new PaginaResponseDTO<>(page.getContent().stream().map(this::aDTO).toList(), page.getNumber(),
				page.getTotalPages(), page.getTotalElements());
	}

	@Override
	public DevolucionResponseDTO obtener(Integer codd) {
		return aDTO(buscarEntidad(codd));
	}

	@Override
	@Transactional
	public DevolucionResponseDTO registrar(DevolucionRequestDTO dto) {
		MPrestamoE prestamo = mPrestamoRepo.findById(dto.getCodp())
				.orElseThrow(() -> new ResourceNotFoundException("Préstamo no encontrado: " + dto.getCodp()));

		if (prestamo.getEstado() == 0) {
			throw new IllegalStateException("No se puede registrar devolución de un préstamo anulado");
		}

		// Validar que cada ejemplar pertenezca al préstamo y siga pendiente (estado =
		// 1)
		for (Integer codinv : dto.getCodinvs()) {
			DPrestamoE det = dPrestamoRepo.findById(new DPrestamoE.DPrestamoId(dto.getCodp(), codinv))
					.orElseThrow(() -> new ResourceNotFoundException(
							"El ejemplar " + codinv + " no pertenece al préstamo " + dto.getCodp()));
			if (det.getEstado() == 0) {
				throw new IllegalStateException("El ejemplar " + codinv + " ya fue devuelto");
			}
		}

		// 1. Insertar cabecera en MDEVOL
		MDevolE mDevol = MDevolE.builder().fecha(LocalDate.now()).codp(dto.getCodp()).login(dto.getLogin()).estado(1)
				.build();
		mDevol = mDevolRepo.save(mDevol);

		// 2. Insertar detalle en DDEVOL, actualizar DPRESTAMO (estado=0 devuelto) y
		// liberar EJEMPLARES (disponible=1)
		final Integer codd = mDevol.getCodd();
		for (Integer codinv : dto.getCodinvs()) {
			dDevolRepo.save(new DDevolE(new DDevolE.DDevolId(codd, codinv)));

			DPrestamoE det = dPrestamoRepo.findById(new DPrestamoE.DPrestamoId(dto.getCodp(), codinv)).get();
			det.setEstado(0);
			dPrestamoRepo.save(det);

			EjemplarE ej = ejemplarRepo.findById(codinv)
					.orElseThrow(() -> new ResourceNotFoundException("Ejemplar no encontrado: " + codinv));
			ej.setDisponible(1);
			ejemplarRepo.save(ej);
		}

		return aDTO(mDevol);
	}

	@Override
	@Transactional
	public DevolucionResponseDTO anular(Integer codd) {
		MDevolE mDevol = buscarEntidad(codd);
		if (mDevol.getEstado() == 0) {
			throw new IllegalStateException("La devolución ya se encuentra anulada");
		}

		// Revertir ejemplares a pendientes por devolver (DPRESTAMO.estado = 1) y
		// ocupados (EJEMPLARES.disponible = 0)
		List<DDevolE> detalles = dDevolRepo.findByIdCodd(codd);
		for (DDevolE d : detalles) {
			Integer codinv = d.getId().getCodinv();

			dPrestamoRepo.findById(new DPrestamoE.DPrestamoId(mDevol.getCodp(), codinv)).ifPresent(det -> {
				det.setEstado(1);
				dPrestamoRepo.save(det);
			});

			ejemplarRepo.findById(codinv).ifPresent(ej -> {
				ej.setDisponible(0);
				ejemplarRepo.save(ej);
			});
		}

		mDevol.setEstado(0);
		return aDTO(mDevolRepo.save(mDevol));
	}

	private MDevolE buscarEntidad(Integer codd) {
		return mDevolRepo.findById(codd)
				.orElseThrow(() -> new ResourceNotFoundException("Devolución no encontrada: " + codd));
	}

	private DevolucionResponseDTO aDTO(MDevolE m) {
		DevolucionResponseDTO dto = new DevolucionResponseDTO();
		dto.setCodd(m.getCodd());
		dto.setFecha(m.getFecha());
		dto.setCodp(m.getCodp());
		dto.setLogin(m.getLogin());
		dto.setEstado(m.getEstado());

		mPrestamoRepo.findById(m.getCodp()).ifPresent(mp -> {
			datoRepo.findById(mp.getCi()).ifPresent(dato -> {
				personaRepo.findById(dato.getCodper()).ifPresent(p -> {
					dto.setNombreEstudiante(p.getNombre() + " " + (p.getAp() != null ? p.getAp() : "") + " "
							+ (p.getAm() != null ? p.getAm() : ""));
				});
			});
		});

		List<DDevolE> detalles = dDevolRepo.findByIdCodd(m.getCodd());
		dto.setDetalle(detalles.stream().map(d -> {
			DevolucionResponseDTO.DetalleDevolucionDTO item = new DevolucionResponseDTO.DetalleDevolucionDTO();
			item.setCodinv(d.getId().getCodinv());
			ejemplarRepo.findById(d.getId().getCodinv()).ifPresent(ej -> {
				item.setCodt(ej.getCodt());
				textoRepo.findById(ej.getCodt()).ifPresent(t -> item.setTituloEjemplar(t.getTitulo()));
			});
			return item;
		}).toList());

		return dto;
	}
}