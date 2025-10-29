console.log("Script is running!")

const fetchTodos = async () => {
    try {
        const response = await fetch('/api/v1/todos');
        const todos = await response.json();

        console.log(todos);
        
    }
    catch (error) {
        console.error("Error fetching todos:", error);
    }
}

fetchTodos();