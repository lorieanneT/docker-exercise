package com.spring.spring_rest.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.spring.spring_rest.entity.Auth_User;

public interface AuthUserRepository extends JpaRepository<Auth_User,Long>{
    Optional<Auth_User> findByUsername(String theUsername);
    @Query("SELECT a.id FROM Auth_User a WHERE a.username = :theUsername")
    Boolean existsByUsername(String theUsername);

}
