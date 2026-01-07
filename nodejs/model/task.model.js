import db from "../config/db.js";

export const getAllTaskModel = (callback) => {
  const query = "SELECT * FROM tasks";
  db.query(query, (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};

export const getTaskByIdModel = (taskId, callback) => {
  const query = "SELECT * FROM tasks WHERE id = ?";
  db.query(query, [taskId], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};

export const createTaskModel = (data, callback) => {
  const query = "INSERT INTO tasks(name,description,state) values(?,?,?)";
  db.query(query, [data.name, data.description, data.state], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};

export const updateTaskModel = (taskId, data, callback) => {
  const query = "UPDATE tasks SET name = ?, description = ?, state = ? WHERE id = ?";
  db.query(
    query,
    [data.name, data.description, data.state, taskId],
    (err, results) => {
      if (err) {
        return callback(err, null);
        }
        callback(null, results);
    }
    );
};
export const deleteTaskModel = (taskId, callback) => {
  const query = "DELETE FROM tasks WHERE id = ?";
    db.query(query, [taskId], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  }
    );
};

export const getTasksByStateModel = (state, callback) => {
  const query = "SELECT * FROM tasks WHERE state = ?";
  db.query(query, [state], (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  }
    );
};

export const updateTaskStateModel = (taskId, state, callback) => {
  const query = "UPDATE tasks SET state = ? WHERE id = ?";
  db.query(
    query,
    [state, taskId],
    (err, results) => {
      if (err) {
        return callback(err, null);
        }
        callback(null, results);
    }
    );
};  
