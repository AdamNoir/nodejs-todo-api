import { Request, Response } from 'express';
import { prisma } from '../../config/prisma';
import { PaginationDto } from '../../domain/dtos/pagination.dto';
import { CreateTodoDto } from '../../domain/dtos/todos/create-todo.dto';
import { UpdateTodoDto } from '../../domain/dtos/todos/update-todo.dto';

export class TodosController {
    constructor(){}

    public getTodos = async (req: Request, res: Response) => {
        const [error, paginationDto] = PaginationDto.create(req.query);

        if (error || !paginationDto) {
            res.status(400).json({ error });
            return;
        }

        const { page, limit, skip, take } = paginationDto;

        const [todos, total] = await Promise.all([
        prisma.todo.findMany({
            skip,
            take,
            orderBy: { id: 'asc' },
        }),
        prisma.todo.count(),
        ]);

        const totalPages = Math.ceil(total / limit);

        res.json({
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
            data: todos,
        });
    }

    public getTodo = async (req: Request, res: Response) => {
        const id = req.params.id!;
        if(isNaN(+id)){
            res.status(400).json({error: `The param ${id} is not valid`});
            return;
        }

        const todo = await prisma.todo.findUnique({
            where: {
                id: +id
            }
        });
        
        if(!todo){
            return res.status(404).json({error: `Todo with ${id} not found`}); 
        }
        return res.json(todo);
    }


    public createTodo = async(req: Request, res: Response) => {
        const [error, createTodoDto] = CreateTodoDto.create(req.body);
        if(error) return res.status(400).json({error});

        const todo = await prisma.todo.create({
            data: createTodoDto!
        });
        res.json(todo);
    }

    public updateTodo = async (req: Request, res: Response) => {
        const id = req.params.id;
        const [error, updateTodoDto] = UpdateTodoDto.create({...req.body, id});

        if(error) res.status(400).json({error}); 
        

        const todo = await prisma.todo.findUnique({ where: { id: +id! } });
        if (!todo) res.status(404).json({ error: `todo ${id} not found` });

        const todoUpdate = await prisma.todo.update({
        where: {
            id: +id!,
        },
        data: updateTodoDto!.values
        });

        res.json(todoUpdate);
    };
    
    
    public deleteTodo = async (req: Request, res: Response) => {
        const id = req.params.id!;
        
        if(isNaN(+id)){
            res.status(400).json({error: `The param ${id} is not valid`});
            return;
        }

        const todo = await prisma.todo.findUnique({
            where: {
                id: +id
            }
        });
        
        if(!todo){
            return res.status(404).json({error: `Todo with ${id} not found`}); 
        }
        await prisma.todo.delete({where: {id: +id}});
        return res.json(todo);
    }
}