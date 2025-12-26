package com.key_cloak_login.controllers;


import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {
	 @GetMapping("/public")
	    public String publicApi() {
	        return "Public API - No Login Required";
	    }

	    @GetMapping("/secure")
	    public String secureApi(Authentication authentication) {
	        return "Hello " + authentication.getName();
	    }

        @GetMapping("/admin")
        @PreAuthorize("hasRole('admin')")
        public String adminApi() {
            return "Hello Admin! You have access to this restricted area.";
        }
}
