"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serializeTask = serializeTask;
function serializeTask(task) {
    return {
        id: task._id.toString(),
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        createdAt: task.createdAt.getTime(),
        updatedAt: task.updatedAt.getTime(),
    };
}
