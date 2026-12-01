"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTasks = listTasks;
exports.getTaskStats = getTaskStats;
exports.getTaskById = getTaskById;
exports.createTask = createTask;
exports.updateTask = updateTask;
exports.deleteTask = deleteTask;
const task_model_1 = require("../models/task.model");
const serialize_1 = require("../lib/serialize");
const task_schema_1 = require("../schemas/task.schema");
const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };
async function listTasks(req, res) {
    const parsed = task_schema_1.listTasksQuerySchema.safeParse(req.query);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const { query, status, priority, sort, page, limit } = parsed.data;
    const filter = {};
    if (status !== 'all')
        filter['status'] = status;
    if (priority !== 'all')
        filter['priority'] = priority;
    if (query)
        filter['$or'] = [
            { title: { $regex: query, $options: 'i' } },
            { description: { $regex: query, $options: 'i' } },
        ];
    if (sort === 'priority') {
        const tasks = await task_model_1.Task.find(filter).lean();
        tasks.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
        const total = tasks.length;
        const skip = (page - 1) * limit;
        const paginated = tasks.slice(skip, skip + limit);
        const totalPages = Math.ceil(total / limit);
        res.json({
            data: paginated.map(serialize_1.serializeTask),
            pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
        });
        return;
    }
    const sortOrder = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
    const skip = (page - 1) * limit;
    const [tasks, total] = await Promise.all([
        task_model_1.Task.find(filter).sort(sortOrder).skip(skip).limit(limit).lean(),
        task_model_1.Task.countDocuments(filter),
    ]);
    const totalPages = Math.ceil(total / limit);
    res.json({
        data: tasks.map(serialize_1.serializeTask),
        pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    });
}
async function getTaskStats(_req, res) {
    const [byStatusRaw, byPriorityRaw, total] = await Promise.all([
        task_model_1.Task.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
        task_model_1.Task.aggregate([{ $group: { _id: '$priority', count: { $sum: 1 } } }]),
        task_model_1.Task.countDocuments(),
    ]);
    const byStatus = { pending: 0, 'in-progress': 0, done: 0 };
    for (const row of byStatusRaw)
        byStatus[row._id] = row.count;
    const byPriority = { low: 0, medium: 0, high: 0 };
    for (const row of byPriorityRaw)
        byPriority[row._id] = row.count;
    res.json({ total, byStatus, byPriority });
}
async function getTaskById(req, res) {
    const task = await task_model_1.Task.findById(req.params['id']).lean();
    if (!task) {
        res.status(404).json({ error: 'Task not found' });
        return;
    }
    res.json((0, serialize_1.serializeTask)(task));
}
async function createTask(req, res) {
    const parsed = task_schema_1.createTaskSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const task = await task_model_1.Task.create(parsed.data);
    res.status(201).json((0, serialize_1.serializeTask)(task));
}
async function updateTask(req, res) {
    const parsed = task_schema_1.updateTaskSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: parsed.error.flatten() });
        return;
    }
    const task = await task_model_1.Task.findByIdAndUpdate(req.params['id'], parsed.data, { new: true }).lean();
    if (!task) {
        res.status(404).json({ error: 'Task not found' });
        return;
    }
    res.json((0, serialize_1.serializeTask)(task));
}
async function deleteTask(req, res) {
    const task = await task_model_1.Task.findByIdAndDelete(req.params['id']);
    if (!task) {
        res.status(404).json({ error: 'Task not found' });
        return;
    }
    res.status(204).send();
}
