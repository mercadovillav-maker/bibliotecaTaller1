package com.biblioteca.biblioteca.exception;

import java.time.LocalDateTime;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

import com.biblioteca.biblioteca.dto.response.ErrorResponseDTO;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(BadCredentialsException.class)
	public ResponseEntity<ErrorResponseDTO> manejarCredencialesInvalidas(BadCredentialsException ex) {
		return construirRespuesta(HttpStatus.UNAUTHORIZED, "Usuario o contraseña incorrectos");
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ErrorResponseDTO> manejarDatosInvalidos(MethodArgumentNotValidException ex) {
		String mensaje = ex.getBindingResult().getFieldErrors().stream().findFirst()
				.map(f -> f.getField() + ": " + f.getDefaultMessage()).orElse("Datos inválidos");
		return construirRespuesta(HttpStatus.BAD_REQUEST, mensaje);
	}

	@ExceptionHandler(CredencialesInvalidasException.class)
	public ResponseEntity<ErrorResponseDTO> manejarContrasenaIncorrecta(CredencialesInvalidasException ex) {
		return construirRespuesta(HttpStatus.UNAUTHORIZED, ex.getMessage());
	}

	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ErrorResponseDTO> manejarNoEncontrado(ResourceNotFoundException ex) {
		return construirRespuesta(HttpStatus.NOT_FOUND, ex.getMessage());
	}

	@ExceptionHandler(ArchivoInvalidoException.class)
	public ResponseEntity<ErrorResponseDTO> manejarArchivoInvalido(ArchivoInvalidoException ex) {
		return construirRespuesta(HttpStatus.BAD_REQUEST, ex.getMessage());
	}

	@ExceptionHandler(MaxUploadSizeExceededException.class)
	public ResponseEntity<ErrorResponseDTO> manejarArchivoMuyGrande(MaxUploadSizeExceededException ex) {
		return construirRespuesta(HttpStatus.valueOf(413), "El archivo supera el tamaño máximo permitido (50 MB).");
	}

	@ExceptionHandler(DataIntegrityViolationException.class)
	public ResponseEntity<ErrorResponseDTO> manejarErrorIntegridad(DataIntegrityViolationException ex) {
		String causa = ex.getMostSpecificCause().getMessage();
		return construirRespuesta(HttpStatus.CONFLICT, "Error de integridad de datos: " + causa);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<ErrorResponseDTO> manejarErrorGeneral(Exception ex) {
		ex.printStackTrace(); // TEMPORAL - para ver el error real
		return construirRespuesta(HttpStatus.INTERNAL_SERVER_ERROR, "Ocurrió un error inesperado");
	}

	@ExceptionHandler(IllegalStateException.class)
	public ResponseEntity<ErrorResponseDTO> manejarEstadoInvalido(IllegalStateException ex) {
		return construirRespuesta(HttpStatus.CONFLICT, ex.getMessage());
	}

	private ResponseEntity<ErrorResponseDTO> construirRespuesta(HttpStatus status, String mensaje) {
		ErrorResponseDTO error = ErrorResponseDTO.builder().status(status.value()).mensaje(mensaje)
				.fecha(LocalDateTime.now()).build();
		return ResponseEntity.status(status).body(error);
	}
}