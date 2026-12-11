package com.biblioteca.biblioteca.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.biblioteca.biblioteca.dto.request.PrestamoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.dto.response.PrestamoResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.DPrestamoE;
import com.biblioteca.biblioteca.model.EjemplarE;
import com.biblioteca.biblioteca.model.MPrestamoE;
import com.biblioteca.biblioteca.repository.DPrestamoRepo;
import com.biblioteca.biblioteca.repository.DatoRepo;
import com.biblioteca.biblioteca.repository.EjemplarRepo;
import com.biblioteca.biblioteca.repository.MPrestamoRepo;
import com.biblioteca.biblioteca.repository.PersonaRepo;
import com.biblioteca.biblioteca.repository.TextoRepo;
import com.biblioteca.biblioteca.repository.UsuarioRepo;
import com.biblioteca.biblioteca.service.IPrestamoService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PrestamoServiceImpl implements IPrestamoService {

	private final MPrestamoRepo mPrestamoRepo;
	private final DPrestamoRepo dPrestamoRepo;
	private final EjemplarRepo ejemplarRepo;
	private final PersonaRepo personaRepo;
	private final TextoRepo textoRepo;
	private final UsuarioRepo usuarioRepo;
	private final DatoRepo datoRepo;

	private static final int TAMANIO_PAGINA = 10;

	@Override
	public PaginaResponseDTO<PrestamoResponseDTO> listar(Integer ci, Integer estado, int pagina) {
		Page<MPrestamoE> page = mPrestamoRepo.buscar(ci, estado, PageRequest.of(pagina, TAMANIO_PAGINA));
		return new PaginaResponseDTO<>(page.getContent().stream().map(this::aDTO).toList(), page.getNumber(),
				page.getTotalPages(), page.getTotalElements());
	}

	@Override
	public PrestamoResponseDTO obtener(Integer codp) {
		return aDTO(buscarEntidad(codp));
	}

	@Override
	@Transactional
	public PrestamoResponseDTO crear(PrestamoRequestDTO dto) {
		for (Integer codinv : dto.getCodinvs()) {
			EjemplarE ej = ejemplarRepo.findById(codinv)
					.orElseThrow(() -> new ResourceNotFoundException("Ejemplar no encontrado: " + codinv));
			if (ej.getDisponible() == 0) {
				throw new IllegalStateException("El ejemplar " + codinv + " no está disponible");
			}
			if (ej.getEstado() == 0) {
				throw new IllegalStateException("El ejemplar " + codinv + " está dado de baja");
			}
		}

		MPrestamoE m = MPrestamoE.builder().fecha(LocalDate.now()).fini(dto.getFini()).ffin(dto.getFfin())
				.tipopres(dto.getTipopres()).estado(1).ci(dto.getCi()).login(dto.getLogin()).build();
		m = mPrestamoRepo.save(m);

		final Integer codp = m.getCodp();
		for (Integer codinv : dto.getCodinvs()) {
			DPrestamoE d = new DPrestamoE(new DPrestamoE.DPrestamoId(codp, codinv), 1);
			dPrestamoRepo.save(d);

			EjemplarE ej = ejemplarRepo.findById(codinv).get();
			ej.setDisponible(0);
			ejemplarRepo.save(ej);
		}

		return aDTO(m);
	}

	@Override
	@Transactional
	public PrestamoResponseDTO anular(Integer codp) {
		MPrestamoE m = buscarEntidad(codp);
		if (m.getEstado() == 0) {
			throw new IllegalStateException("El préstamo ya está anulado");
		}

		List<DPrestamoE> detalles = dPrestamoRepo.findByIdCodp(codp);
		for (DPrestamoE d : detalles) {
			d.setEstado(0);
			dPrestamoRepo.save(d);

			ejemplarRepo.findById(d.getId().getCodinv()).ifPresent(ej -> {
				ej.setDisponible(1);
				ejemplarRepo.save(ej);
			});
		}

		m.setEstado(0);
		return aDTO(mPrestamoRepo.save(m));
	}

	@Override
	public List<PrestamoResponseDTO> misPrestamos(String login) {
		// login -> usuario -> persona (codper) -> CI -> préstamos de esa CI
		return usuarioRepo.findByLogin(login)
				.flatMap(u -> datoRepo.findByCodper(u.getCodper()))
				.map(d -> mPrestamoRepo.findByCiOrderByCodpDesc(d.getCi()).stream().map(this::aDTO).toList())
				.orElse(List.of());
	}

	private MPrestamoE buscarEntidad(Integer codp) {
		return mPrestamoRepo.findById(codp)
				.orElseThrow(() -> new ResourceNotFoundException("Préstamo no encontrado: " + codp));
	}

	private PrestamoResponseDTO aDTO(MPrestamoE m) {
		PrestamoResponseDTO dto = new PrestamoResponseDTO();
		dto.setCodp(m.getCodp());
		dto.setFecha(m.getFecha());
		dto.setFini(m.getFini());
		dto.setFfin(m.getFfin());
		dto.setTipopres(m.getTipopres());
		dto.setEstado(m.getEstado());
		dto.setCi(m.getCi());
		dto.setLogin(m.getLogin());

		datoRepo.findById(m.getCi()).flatMap(d -> personaRepo.findById(d.getCodper())).ifPresent(p -> dto.setNombrePersona((p.getNombre() + " "
				+ (p.getAp() != null ? p.getAp() : "") + " " + (p.getAm() != null ? p.getAm() : "")).trim()));

		List<DPrestamoE> detalles = dPrestamoRepo.findByIdCodp(m.getCodp());
		dto.setDetalle(detalles.stream().map(d -> {
			PrestamoResponseDTO.DetallePrestamoDTO det = new PrestamoResponseDTO.DetallePrestamoDTO();
			det.setCodinv(d.getId().getCodinv());
			det.setEstado(d.getEstado());
			ejemplarRepo.findById(d.getId().getCodinv()).ifPresent(ej -> {
				det.setCodt(ej.getCodt());
				textoRepo.findById(ej.getCodt()).ifPresent(t -> det.setTituloTexto(t.getTitulo()));
			});
			return det;
		}).toList());

		return dto;
	}
}