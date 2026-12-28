package com.praveen.portfolio;

import com.praveen.portfolio.Profile.*;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
public class ProfileController {
    @GetMapping("/api/profile")
    public Profile profile() {
        return new Profile(
            "Praveen Dhanaraj",
            "Software Developer · BSc Computer Science, Memorial University · St. John's, NL",
            "Computer Science graduate from Memorial University with hands-on experience in software development, web technologies, and mobile applications. Skilled in Java, Spring Boot, JavaScript, Flutter, Firebase, and MySQL, with experience building practical software solutions and maintaining business websites. Passionate about problem-solving, continuous learning, and space exploration, with a strong interest in creating innovative technology.",
            List.of("Java", "JavaScript", "Dart", "Python", "SQL", "C", "C++", "Spring Boot", "Flutter", "HTML5", "CSS3", "Firebase Authentication", "Cloud Firestore", "Realtime Database", "Cloud Functions", "MySQL", "MongoDB", "SQLite", "Git / GitHub", "Maven", "Object-oriented design", "UML", "Agile", "Unit & integration testing", "LIME / SHAP", "Adversarial search"),
            List.of(
                new Job("Web Developer, Website Maintenance (Part-time)", "Sunroot Travels · sunroottravels.com", "Sep 2025 - Present", List.of("Maintain the existing travel website using HTML, CSS and JavaScript", "Work with the owner to update travel information and implement changes", "Troubleshoot mobile layouts and maintain customer inquiry forms")),
                new Job("Quality Assurance Intern", "Millennium IT Software (Private) Limited, an LSEG business · Colombo", "Aug - Sep 2022", List.of("Studied Selenium testing concepts and learned Jira and Confluence", "Attended Agile meetings and observed demonstrations of software delivery pipelines")),
                new Job("Junior Software Engineer (Part-time)", "NIX Technologies · Colombo", "Feb 2020 - May 2021", List.of("Built a Java inventory application for a hardware retailer and designed its MySQL database", "Delivered a website for an educational consultancy using HTML, CSS and JavaScript", "Clarified client requirements and prepared proposals and reports"))
            ),
            List.of(
                new Job("Head Cashier", "Orange Store · Torbay, NL", "Jun 2023 - Sep 2026", List.of("Supervised and trained cashiers, resolved point-of-sale issues and handled customer complaints", "Opened and closed the store, reconciled cash, monitored inventory and prepared daily sales reports")),
                new Job("Junior Sandwich Artist", "Subway · Paradise, NL", "Jan - Apr 2023", List.of("Prepared orders, assisted customers and maintained food quality standards")),
                new Job("Student Counselor", "ESOFT Metro Campus · Colombo, Sri Lanka", "May - Jul 2022", List.of("Advised students on education pathways and helped resolve lecture scheduling conflicts")),
                new Job("Customer Service Representative", "Chinese Dragon Cafe · Colombo, Sri Lanka", "Jan - May 2020", List.of("Took customer orders and answered questions about menu items and allergens"))
            ),
            List.of(
                new Item("Bachelor of Science, Computer Science", "Memorial University of Newfoundland · St. John's, NL", "May 2022 - Dec 2026", "Degree requirements completed · 120 credits · Major GPA 3.28 · Cumulative GPA 3.08"),
                new Item("Higher Diploma in Information Technology", "SLIIT Academy · Colombo, Sri Lanka", "Jan 2020 - Dec 2021", "68 credits · Cumulative GPA 2.70 · Final-semester GPA 3.52. Academic context: First-year grades were capped at C under the COVID-19 online-learning assessment policy."),
                new Item("Foundation Certificate in Information Technology", "SLIIT Academy · Colombo, Sri Lanka", "Jan 2019 - Jan 2020", "Cumulative GPA 3.80 · Dean's List for three consecutive terms")
            ),
            List.of(
                new Item("Software Development Team Member", "ISL RoboRacer · Intelligent Systems Laboratory, Memorial University", "Sep 2026 - Present", "Reviewed a locally developed dashboard and identified issues with two-factor authentication."),
                new Item("Executive Committee Member", "Sri Lankan Buddhist & Well-Wishers Community of NL; Ilangai Tamil Sangam Newfoundland", "2026 - 2027", "Event planning, committee meetings, and volunteer coordination."),
                new Item("Event Volunteer", "Science Rendezvous · Memorial University", "May 2026", "Guided children and families through interactive computer science activities."),
                new Item("Vice President", "Ilangai Tamil Sangam Newfoundland", "Apr 2024 - Apr 2025", "Organized cultural events and coordinated volunteers and executive members."),
                new Item("Batch Representative", "SLIIT Academy", "Jan 2020 - Jan 2022", "Represented students at administrative meetings and organized activities."),
                new Item("AWS training", "Amazon Web Services", "In progress", "Training in progress; not a certification claim."),
                new Item("CyberShield: Introduction to Cyber Security Principles", "IEEE Student Branch and IEEE Computer Society of SLIIT", "May 2021", "Completed training."),
                new Item("Certificate in C++ Programming", "ESOFT Metro Campus", "Jan 2020", ""),
                new Item("WHMIS Certificate", "AixSafety.com", "Jun 2025", "")
            ),
            new Contact("praveendhanaraj7@gmail.com", "709 351 7031", "https://www.linkedin.com/in/praveen-d7/", "St. John's, NL, Canada")
        );
    }
}
