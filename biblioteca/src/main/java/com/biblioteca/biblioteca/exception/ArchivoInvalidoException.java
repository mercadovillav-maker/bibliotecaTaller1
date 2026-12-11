package com.biblioteca.biblioteca.exception;

public class ArchivoInvalidoException extends RuntimeException {
	public ArchivoInvalidoException(String mensaje) {
		super(mensaje);
	}
}