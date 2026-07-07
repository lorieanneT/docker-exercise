package com.spring.spring_rest.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.spring.spring_rest.dto.StudentDto;
import com.spring.spring_rest.entity.Student;
import com.spring.spring_rest.exception.StudentNotFoundException;
import com.spring.spring_rest.mapper.StudentMapper;
import com.spring.spring_rest.repository.StudentRepository;

@Service
public class StudentServiceImplement implements StudentService {
    
    private StudentRepository studentRepo;
    
    public StudentServiceImplement(StudentRepository studentRepo) {
        this.studentRepo = studentRepo;
    }
    
    @Override
    public StudentDto createStudent(StudentDto theStudentDto) {
        Student theStudent = StudentMapper.mapToStudent(theStudentDto);
        Student saved = studentRepo.save(theStudent);
        return StudentMapper.mapToStudentsDto(saved);
    }
    
    @Override
    public StudentDto getStudentById(Long theId) {
        Student student = studentRepo.findById(theId)
                .orElseThrow(() ->
                            new StudentNotFoundException("Student id " + theId + 
                                                                " not found!")
                        
                        );
        return StudentMapper.mapToStudentsDto(student);
    }
    
    @Override
    public List<StudentDto> getAllStudents(){
        List<Student> students = studentRepo.findAll();
        return students.stream().map(
                (student)-> StudentMapper.mapToStudentsDto(student))
                .collect(Collectors.toList());
    }
    
    @Override 
    public StudentDto updateStudent(Long theId, StudentDto theStudentDto) {
        Student student = studentRepo.findById(theId)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student id " + theId + " not found!" ));
        student.setFirstName(theStudentDto.getFirstName());
        student.setLastName(theStudentDto.getLastName());
        student.setEmail(theStudentDto.getEmail());
        
        Student saved = studentRepo.save(student);
        return StudentMapper.mapToStudentsDto(saved);
    }
    
    @Override
    public StudentDto patchStudent(Long theId, StudentDto theStudentDto) {
        Student student = studentRepo.findById(theId)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student id " + theId + " not found!"));
        
        if(theStudentDto.getFirstName() != null) {
            student.setFirstName(theStudentDto.getFirstName());
        }
        if(theStudentDto.getLastName() != null) {
            student.setLastName(theStudentDto.getLastName());
        }
        if(theStudentDto.getEmail() != null) {
            student.setEmail(theStudentDto.getEmail());
        }
        
        Student saved = studentRepo.save(student);
        return StudentMapper.mapToStudentsDto(saved);
    }
    
    @Override
    public void deleteStudentById(Long theId) {
        studentRepo.findById(theId)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student Id " + theId + " not found!"));
        studentRepo.deleteById(theId);
    }
    
    

}
