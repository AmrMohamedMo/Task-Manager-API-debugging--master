const Task = require( "../models/Task" );

// async await
const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    // validation 
    if ( !title ) return res.status( 400 ).json( { msg: "Title is required" } );
    // create new task
    const newTask = await Task.create( { title } );
    // response
    res.status( 201 ).json( { msg: "Task Created", data: newTask } );
  } catch (error) {
    console.log(error);
  }
  // err
  // Task.create({ title }).then((task) => {
  //   res.status(200).json({ msg: "Task Created", data: task });
  // });
};

// const getTasks = async ( req, res ) => {
  
//   try {
//     const { title } = req.query;
//     const getAllTasks = await Task.find({ title: title });
//     res.status(200).json({ msg: "Tasks List", data: getAllTasks });
//   } catch (error) {
//     res.status(500).json({ msg: "Error fetching tasks", error });
//   }

//   // Task.find().then((tasks) => {
//   //   res.status(200).json({ msg: "Tasks List", data: tasks });
//   // });
// };






const getTasks = async ( req, res ) => {
  try {
    const { title } = req.query;
    // check if title is exist in query
    const query = title ? { title: title } : {};
    // if title exist in query then find by title else find all tasks
    const getAllTasks = await Task.find( query );
    res.status( 200 ).json( { msg: "Tasks List", data: getAllTasks } );
    
  } catch ( error ) {
    res.status( 500 ).json( { msg: "Error fetching tasks", error } );
  }
};



const createTaskWithCheck = async (req, res) => {
  const { title } = req.body; 

  // if this task is already exist in DB
  const exist = await Task.findOne( { title: title } );

  if ( exist ) return res.status( 400 ).json( { msg: "Task already exists" } );
  
  else {
    const task = await Task.create({ title });
    res.status(201).json({ msg: "Task Created", data: task });
  }
};

module.exports = {
  createTask,
  getTasks,
  createTaskWithCheck,
};

