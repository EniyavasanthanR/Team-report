"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Repository = void 0;
class Repository {
    records = [];
    // Add a new record
    add(record) {
        const existingRecord = this.search(record.id);
        if (existingRecord) {
            throw new Error(`Record with ID ${record.id} already exists.`);
        }
        this.records.push(record);
        console.log(`Record with ID ${record.id} added successfully.`);
    }
    // Search for a record using its ID
    search(id) {
        return this.records.find(record => record.id === id);
    }
    // Update an existing record
    update(id, updatedData) {
        const record = this.search(id);
        if (!record) {
            console.log(`Record with ID ${id} not found.`);
            return false;
        }
        Object.assign(record, updatedData);
        console.log(`Record with ID ${id} updated successfully.`);
        return true;
    }
    // Delete a record using its ID
    delete(id) {
        const index = this.records.findIndex(record => record.id === id);
        if (index === -1) {
            console.log(`Record with ID ${id} not found.`);
            return false;
        }
        this.records.splice(index, 1);
        console.log(`Record with ID ${id} deleted successfully.`);
        return true;
    }
    // Retrieve all records
    getAll() {
        return [...this.records];
    }
}
exports.Repository = Repository;
