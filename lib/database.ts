import * as SQLite from "expo-sqlite";

export type Note = {
    id: number;
    title: string;
    category: string;
    description: string;
}

const db = SQLite.openDatabaseSync("notesv1.db");

export function initDatabase(){
    try {
        db.execSync(`
            CREATE TABLE IF NOT EXISTS notes (
             id INTEGER PRIMARY KEY AUTOINCREMENT,
             title TEXT NOT NULL,
             category TEXT NOT NULL,
             description TEXT
            );
        `);
    } catch (error){
        console.error("There were problemes initializing database:", error);
        throw error;
    }
}

export function addNotes(title: string, category: string, description: string){
    try{
        db.runSync(
            "INSERT INTO notes (title, category, description) VALUES (?, ?, ?)",
            [title, category, description]
        );
    } catch (error) {
        console.error("Error adding notes:", error);
        throw error;
    }
}

export function deleteNotes(id:number){
    try{
        db.runSync(
            "DELETE FROM notes WHERE id = ?",
            [id]
        );
    } catch (error) {
        console.error("Error deleting notes:", error);
        throw error;
    }
}


export function getNotes(): Note[]{
    try{
        return db.getAllSync(
            "SELECT * FROM notes ORDER BY id DESC"
        ) as Note[];
    } catch (error) {
        console.error("Error fetching notes:", error);
        throw error;
    }
}

export function editNotes(id: number, title: string, category: string, description: string){
    try{
        db.runSync(
            "UPDATE notes SET title = ?, category = ?, description = ? WHERE id = ?",
            [title, category, description, id]
        );
    } catch (error) {
        console.error("Error updating notes:", error);
        throw error;
    }
}