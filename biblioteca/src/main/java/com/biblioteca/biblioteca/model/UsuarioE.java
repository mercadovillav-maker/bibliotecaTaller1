package com.biblioteca.biblioteca.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "usuarios")
public class UsuarioE implements UserDetails {

    @Id
    @Column(name = "login", length = 15, nullable = false)
    private String login;

    @NotBlank
    @Column(name = "passwd", length = 200, nullable = false)
    private String passwd;

    @Column(name = "estado", nullable = false)
    private Integer estado;

    @Column(name = "codper", nullable = false)
    private Integer codper;

    // TODO: cuando mapeemos ROLUSU, esto será una relación @ManyToMany hacia RolE.
    // Por ahora se elimina el campo "rol" porque esa columna ya no existe en la
    // tabla "usuarios" (el modelo v2 maneja roles mediante la tabla ROLUSU).

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // Placeholder temporal hasta mapear la relación real Usuario-Rol (tabla ROLUSU).
        return List.of(new SimpleGrantedAuthority("ROLE_USER"));
    }

    @Override
    public String getUsername() {
        return login;
    }

    @Override
    public String getPassword() {
        return passwd;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return this.estado != null && this.estado == 1;
    }
}