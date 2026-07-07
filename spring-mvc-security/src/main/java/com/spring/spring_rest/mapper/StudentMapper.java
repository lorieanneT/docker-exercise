package com.spring.spring_rest.mapper;

import com.spring.spring_rest.dto.StudentDto;
import com.spring.spring_rest.entity.Student;

public class StudentMapper {
    
    // method will map Student to StudentsDto 
    public static StudentDto mapToStudentsDto(Student theStudent) {
        return new StudentDto(theStudent.getId(),
                              theStudent.getFirstName(),
                              theStudent.getLastName(),
                              theStudent.getEmail()
                              );
    }
    
    //method will map StudentsDto to Student
    public static Student mapToStudent(StudentDto theStudentDto) {
        return new Student (theStudentDto.getId(),
                            theStudentDto.getFirstName(),
                            theStudentDto.getLastName(),
                            theStudentDto.getEmail()
                            );
    }

}
