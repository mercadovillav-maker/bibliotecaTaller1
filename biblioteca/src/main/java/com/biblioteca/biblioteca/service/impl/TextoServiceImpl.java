package com.biblioteca.biblioteca.service.impl;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.biblioteca.biblioteca.dto.request.TextoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.dto.response.TextoResponseDTO;
import com.biblioteca.biblioteca.exception.ArchivoInvalidoException;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.AutorE;
import com.biblioteca.biblioteca.model.EscribenE;
import com.biblioteca.biblioteca.model.TextoE;
import com.biblioteca.biblioteca.model.TipoE;
import com.biblioteca.biblioteca.model.TipoTexE;
import com.biblioteca.biblioteca.repository.AreaRepo;
import com.biblioteca.biblioteca.repository.AutorRepo;
import com.biblioteca.biblioteca.repository.EditorialRepo;
import com.biblioteca.biblioteca.repository.EscribenRepo;
import com.biblioteca.biblioteca.repository.TextoRepo;
import com.biblioteca.biblioteca.repository.TipoRepo;
import com.biblioteca.biblioteca.repository.TipoTexRepo;
import com.biblioteca.biblioteca.service.ITextoService;

@Service
public class TextoServiceImpl implements ITextoService {

	private static final int TAMANIO_PAGINA = 15;
	private static final Path CARPETA_DOCUMENTOS = Paths.get("uploads/documentos");

	@Autowired
	private TextoRepo textoRepo;

	@Autowired
	private EscribenRepo escribenRepo;

	@Autowired
	private AutorRepo autorRepo;

	@Autowired
	private AreaRepo areaRepo;

	@Autowired
	private EditorialRepo editorialRepo;

	@Autowired
	private TipoRepo tipoRepo;

	@Autowired
	private TipoTexRepo tipoTexRepo;

	@Override
	public PaginaResponseDTO<TextoResponseDTO> listar(String filtro, Integer estado, Integer coda, Integer code,
			Integer codtipo, int pagina) {
		String texto = (filtro == null || filtro.isBlank()) ? null : filtro.trim();
		Page<TextoE> resultado = textoRepo.buscar(texto, estado, coda, code, codtipo,
				PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		List<TextoResponseDTO> contenido = resultado.getContent().stream().map(this::aDTO).collect(Collectors.toList());
		return PaginaResponseDTO.<TextoResponseDTO>builder().contenido(contenido).paginaActual(resultado.getNumber())
				.totalPaginas(resultado.getTotalPages()).totalElementos(resultado.getTotalElements()).build();
	}

	@Override
	public TextoResponseDTO obtener(Integer codt) {
		return aDTO(buscarEntidad(codt));
	}

	@Override
	@Transactional
	public TextoResponseDTO crear(TextoRequestDTO request) {
		validarReferencias(request);

		TextoE texto = TextoE.builder().titulo(request.getTitulo().trim()).resumen(request.getResumen())
				.isbn(request.getIsbn()).edicion(request.getEdicion()).fechapub(request.getFechapub())
				.coda(request.getCoda()).code(request.getCode()).estado(1).build();
		texto = textoRepo.save(texto);

		sincronizarAutores(texto.getCodt(), request.getAutores());
		guardarTipo(texto.getCodt(), request.getCodtipo());
		return aDTO(texto);
	}

	@Override
	@Transactional
	public TextoResponseDTO modificar(Integer codt, TextoRequestDTO request) {
		validarReferencias(request);

		TextoE texto = buscarEntidad(codt);
		texto.setTitulo(request.getTitulo().trim());
		texto.setResumen(request.getResumen());
		texto.setIsbn(request.getIsbn());
		texto.setEdicion(request.getEdicion());
		texto.setFechapub(request.getFechapub());
		texto.setCoda(request.getCoda());
		texto.setCode(request.getCode());
		texto = textoRepo.save(texto);

		sincronizarAutores(codt, request.getAutores());
		guardarTipo(codt, request.getCodtipo());
		return aDTO(texto);
	}

	@Override
	@Transactional
	public void darDeBaja(Integer codt) {
		TextoE texto = buscarEntidad(codt);
		texto.setEstado(0);
		textoRepo.save(texto);
	}

	@Override
	@Transactional
	public void habilitar(Integer codt) {
		TextoE texto = buscarEntidad(codt);
		texto.setEstado(1);
		textoRepo.save(texto);
	}

	@Override
	public List<AutorE> listarAutores(Integer codt) {
		List<Integer> codas = escribenRepo.findByCodt(codt).stream().map(EscribenE::getCoda)
				.collect(Collectors.toList());
		return autorRepo.findAllById(codas);
	}

	@Override
	@Transactional
	public void subirDocumento(Integer codt, MultipartFile archivo) {
		buscarEntidad(codt);

		TipoTexE tipoTex = tipoTexRepo.findByCodt(codt).stream().findFirst()
				.orElseThrow(() -> new IllegalStateException("Primero asigna un tipo al texto."));
		TipoE tipo = tipoRepo.findById(tipoTex.getCodtipo())
				.orElseThrow(() -> new ResourceNotFoundException("El tipo indicado no existe."));

		if (!Integer.valueOf(1).equals(tipo.getSw())) {
			throw new IllegalStateException("El tipo de este texto no requiere documento digital.");
		}

		try {
			if (archivo.isEmpty()) {
				throw new ArchivoInvalidoException("Debes seleccionar un documento.");
			}

			// Un PDF real empieza con los bytes "%PDF-"
			byte[] cabecera = archivo.getInputStream().readNBytes(5);
			boolean esPdf = cabecera.length == 5 && cabecera[0] == 0x25 && cabecera[1] == 0x50 && cabecera[2] == 0x44
					&& cabecera[3] == 0x46 && cabecera[4] == 0x2D;
			if (!esPdf) {
				throw new ArchivoInvalidoException("Formato no permitido. Solo se aceptan documentos PDF.");
			}

			Files.createDirectories(CARPETA_DOCUMENTOS);
			String nombre = UUID.randomUUID().toString().replace("-", "") + ".pdf";
			archivo.transferTo(CARPETA_DOCUMENTOS.resolve(nombre));

			String anterior = tipoTex.getDocum();
			tipoTex.setDocum(nombre);
			tipoTexRepo.save(tipoTex);

			// Si ya tenía un documento, se elimina el archivo viejo
			if (anterior != null) {
				Files.deleteIfExists(CARPETA_DOCUMENTOS.resolve(anterior));
			}
		} catch (IOException e) {
			throw new ArchivoInvalidoException("No se pudo guardar el documento.");
		}
	}

	@Override
	public Resource obtenerDocumento(Integer codt) {
		TipoTexE tipoTex = tipoTexRepo.findByCodt(codt).stream().filter(t -> t.getDocum() != null).findFirst()
				.orElseThrow(() -> new ResourceNotFoundException("Este texto no tiene documento digital."));

		Resource recurso = new FileSystemResource(CARPETA_DOCUMENTOS.resolve(tipoTex.getDocum()));
		if (!recurso.exists()) {
			throw new ResourceNotFoundException("No se encontró el archivo del documento.");
		}
		return recurso;
	}

	// ---------------------- Métodos privados ----------------------

	private TextoE buscarEntidad(Integer codt) {
		return textoRepo.findById(codt).orElseThrow(() -> new ResourceNotFoundException("Texto no encontrado."));
	}

	private void validarReferencias(TextoRequestDTO request) {
		if (!areaRepo.existsById(request.getCoda())) {
			throw new ResourceNotFoundException("El área indicada no existe.");
		}
		if (!editorialRepo.existsById(request.getCode())) {
			throw new ResourceNotFoundException("La editorial indicada no existe.");
		}
		if (request.getCodtipo() != null && !tipoRepo.existsById(request.getCodtipo())) {
			throw new ResourceNotFoundException("El tipo indicado no existe.");
		}
		if (request.getAutores() != null) {
			for (Integer coda : request.getAutores()) {
				if (!autorRepo.existsById(coda)) {
					throw new ResourceNotFoundException("El autor " + coda + " no existe.");
				}
			}
		}
	}

	// Deja al texto con exactamente los autores indicados (tabla ESCRIBEN)
	private void sincronizarAutores(Integer codt, List<Integer> autores) {
		if (autores == null) {
			return;
		}

		Set<Integer> porAsignar = new HashSet<>(autores);

		for (EscribenE actual : escribenRepo.findByCodt(codt)) {
			if (!porAsignar.remove(actual.getCoda())) {
				escribenRepo.delete(actual);
			}
		}

		for (Integer coda : porAsignar) {
			escribenRepo.save(EscribenE.builder().codt(codt).coda(coda).build());
		}
	}

	// Deja al texto con un solo tipo (tabla TIPOTEX). Si el tipo no cambia,
	// conserva el nombre del documento que ya tenía.
	private void guardarTipo(Integer codt, Integer codtipo) {
		if (codtipo == null) {
			return;
		}

		boolean yaExiste = false;
		for (TipoTexE actual : tipoTexRepo.findByCodt(codt)) {
			if (actual.getCodtipo().equals(codtipo)) {
				yaExiste = true;
			} else {
				tipoTexRepo.delete(actual);
			}
		}

		if (!yaExiste) {
			tipoTexRepo.save(TipoTexE.builder().codt(codt).codtipo(codtipo).build());
		}
	}

	private TextoResponseDTO aDTO(TextoE t) {
		TextoResponseDTO dto = TextoResponseDTO.builder().codt(t.getCodt()).titulo(t.getTitulo())
				.resumen(t.getResumen()).isbn(t.getIsbn()).edicion(t.getEdicion()).fechapub(t.getFechapub())
				.coda(t.getCoda()).code(t.getCode()).estado(t.getEstado()).build();

		tipoTexRepo.findByCodt(t.getCodt()).stream().findFirst().ifPresent(tt -> {
			dto.setCodtipo(tt.getCodtipo());
			dto.setDocum(tt.getDocum());
			tipoRepo.findById(tt.getCodtipo()).ifPresent(tipo -> dto.setTipoNombre(tipo.getNombre()));
		});

		return dto;
	}
}