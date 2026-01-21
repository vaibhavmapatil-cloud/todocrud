import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/int';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  @Input() todoArr: Array<Itodo> = []
  @Output() removedata: EventEmitter<string> = new EventEmitter<string>()
  @Output() editdata: EventEmitter<Itodo>= new EventEmitter<Itodo>()
  constructor() { }

  ngOnInit(): void {

  }




  OnRemove(id: string) {
this.removedata.emit(id)
  }

OnEdit(obj:Itodo){
this.editdata.emit(obj)
}



trackById(index: number, todo: any):number{
  return todo.todoId;
}
}
