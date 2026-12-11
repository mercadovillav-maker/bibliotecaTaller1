package com.biblioteca.biblioteca.exception;

public class CredencialesInvalidasException extends RuntimeException {
	public CredencialesInvalidasException(String mensaje) {
		super(mensaje);
	}
}