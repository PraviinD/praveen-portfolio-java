package com.praveen.portfolio;

import java.util.List;

public record Profile(String name, String tagline, String about, List<String> skills,
                      List<Job> experience, List<Job> additionalEmployment, List<Item> education, List<Item> honors, Contact contact) {
    public record Job(String role, String org, String date, List<String> points) {}
    public record Item(String title, String org, String date, String detail) {}
    public record Contact(String email, String phone, String linkedin, String location) {}
}
