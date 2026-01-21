import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/int';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  @ViewChild('todoForm') todoForm !: NgForm
  @Output() emitNewTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() updatetodo: EventEmitter<Itodo> = new EventEmitter<Itodo>()

  @Input() getdata !: Itodo


  isineditmode!: boolean;
  constructor(private snackbar: MatSnackBar ) { }



  ngOnChanges(changes: SimpleChanges): void {
    if (changes['getdata']['currentValue']) {
      this.isineditmode = true
      this.todoForm.form.patchValue(changes['getdata']['currentValue'])

    }
  }

  ngOnInit(): void {
  }
  OnTodoAdd() {
    if (this.todoForm.valid) {
      let todo: Itodo = {
        ...this.todoForm.value,
        todoId: Date.now().toString()
      }
      this.todoForm.reset()

      this.emitNewTodo.emit(todo)
      this.snackbar.open(`todo item add succesfully  ${todo.todoItem}`,'Close',{
      verticalPosition:('top'),
      horizontalPosition:('center'),
      duration:3000

    })
    }
  }
  onupdate() {
    let obj = {
      ...this.todoForm.value,
      todoId: this.getdata.todoId
    }
    this.updatetodo.emit(obj)
    this.isineditmode = false
    this.todoForm.reset()
    
  }
}


