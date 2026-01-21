import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/int';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  todoArrs: Array<Itodo> = [
    {
      todoItem: 'js',
      todoId: '123'
    },
    {
      todoItem: 'ts',
      todoId: '124'
    },
    {
      todoItem: 'angular',
      todoId: '124'
    }
  ]
  editobj!: Itodo
  constructor() { }

  ngOnInit(): void {
  }

  Addtodo(obj: Itodo) {
    this.todoArrs.unshift(obj)

  }
  OnEdot(obj: Itodo) {
this.editobj=obj

  }


  OnRemove(id: string) {
    let getindex = this.todoArrs.findIndex(a => a.todoId === id)
    this.todoArrs.splice(getindex, 1)
  }
  Updateobj(obj:Itodo){
    let getindex=this.todoArrs.findIndex(a=>a.todoId===obj.todoId)
    this.todoArrs[getindex]=obj
    
  }
}
