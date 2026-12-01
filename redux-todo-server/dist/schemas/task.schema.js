"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTasksQuerySchema = exports.updateTaskSchema = exports.createTaskSchema = void 0;
const zod_1 = require("zod");
const statusValues = ['pending', 'in-progress', 'done'];
const priorityValues = ['low', 'medium', 'high'];
const sortValues = ['newest', 'oldest', 'priority'];
exports.createTaskSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(255),
    description: zod_1.z.string().max(2000).default(''),
    status: zod_1.z.enum(statusValues).default('pending'),
    priority: zod_1.z.enum(priorityValues).default('medium'),
});
exports.updateTaskSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(255).optional(),
    description: zod_1.z.string().max(2000).optional(),
    status: zod_1.z.enum(statusValues).optional(),
    priority: zod_1.z.enum(priorityValues).optional(),
});
exports.listTasksQuerySchema = zod_1.z.object({
    query: zod_1.z.string().default(''),
    status: zod_1.z.enum(['all', ...statusValues]).default('all'),
    priority: zod_1.z.enum(['all', ...priorityValues]).default('all'),
    sort: zod_1.z.enum(sortValues).default('newest'),
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(10),
});
