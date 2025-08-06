/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { Student } from './student.interface';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';


@Injectable()
export class StudentsService {

    private students: Student[] = [];

    private idCounter = 1;



    create(dto: CreateStudentDto): Student {

        const newStudent: Student = {
            id: this.idCounter++, ...dto
        };
        this.students.push(newStudent)
        return newStudent;

    }



    findAll(): Student[] {

        return this.students;
    }



    findOne(id:number):Student{


        const student=this.students.find(s=>s.id===id);
        if(!student)throw new NotFoundException('Student not found')

            return student;



    }


update(id:number,dto:UpdateStudentDto):Student{

const student=this.findOne(id);

const updated={...student,...dto};

this.students=this.students.map(s=>(s.id===id?updated:s))
return updated

}



remove(id:number):void{


    this.findOne(id);
    this.students=this.students.filter(s=>s.id!==id);
}


}






