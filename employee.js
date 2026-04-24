const fs = require("fs");
const readline = require("readline");

const FILE = "employees.json";

// Load data from file
let employees = [];
if (fs.existsSync(FILE)) {
  const data = fs.readFileSync(FILE);
  employees = JSON.parse(data);
}

// Save data to file
function saveData() {
  fs.writeFileSync(FILE, JSON.stringify(employees, null, 2));
}

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Menu
function menu() {
  console.log("\n=== Employee Management System ===");
  console.log("1. Add Employee");
  console.log("2. View Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Choose option: ", handleMenu);
}

// Handle menu choice
function handleMenu(choice) {
  switch (choice) {
    case "1":
      addEmployee();
      break;
    case "2":
      viewEmployees();
      break;
    case "3":
      updateEmployee();
      break;
    case "4":
      deleteEmployee();
      break;
    case "5":
      console.log("Exiting...");
      rl.close();
      break;
    default:
      console.log("Invalid choice!");
      menu();
  }
}

// Add Employee
function addEmployee() {
  rl.question("Enter Name: ", (name) => {
    if (!name) {
      console.log("Name cannot be empty!");
      return menu();
    }

    rl.question("Enter Role: ", (role) => {
      if (!role) {
        console.log("Role cannot be empty!");
        return menu();
      }

      const id = Date.now();
      employees.push({ id, name, role });

      saveData();
      console.log("Employee added!");
      menu();
    });
  });
}

// View Employees
function viewEmployees() {
  console.log("\n--- Employee List ---");

  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    employees.forEach((emp) => {
      console.log(`ID: ${emp.id} | Name: ${emp.name} | Role: ${emp.role}`);
    });
  }

  menu();
}

// Update Employee
function updateEmployee() {
  rl.question("Enter Employee ID to update: ", (id) => {
    const emp = employees.find((e) => e.id == id);

    if (!emp) {
      console.log("Employee not found!");
      return menu();
    }

    rl.question("Enter new name: ", (name) => {
      rl.question("Enter new role: ", (role) => {
        emp.name = name || emp.name;
        emp.role = role || emp.role;

        saveData();
        console.log("Employee updated!");
        menu();
      });
    });
  });
}

// Delete Employee
function deleteEmployee() {
  rl.question("Enter Employee ID to delete: ", (id) => {
    const index = employees.findIndex((e) => e.id == id);

    if (index === -1) {
      console.log("Employee not found!");
      return menu();
    }

    employees.splice(index, 1);
    saveData();

    console.log("Employee deleted!");
    menu();
  });
}

// Start app
menu();