const workers = [
  { firstName: "Lola", lastName: "Ade", email: "adelola@gmail.com", age: 32, salary: 500000,
  },
  { firstName: "John", lastName: "Doe", email: "johndoe@gmail.com", age: 28, salary: 450000,
  },
  { firstName: "Jane", lastName: "Smith", email: "janesmith@gmail.com", age: 35, salary: 550000,
  },
  {firstName: "Michael",lastName: "Johnson",email: "michaeljohnson@gmail.com",age: 40,salary: 600000,},
  { firstName: "Emily", lastName: "Davis", email: "emilydavis@gmail.com", age: 30, salary: 200000,
  },
  { firstName: "David", lastName: "Wilson", email: "davidwilson@gmail.com", age: 38, salary: 150000,
  },
  {
    firstName: "Sarah",
    lastName: "Taylor",
    email: "sarahtaylor@gmail.com",
    age: 25,
    salary: 400000,
  },
  { firstName: "Daniel", lastName: "Anderson", email: "danielanderson@gmail.com", age: 33, salary: 300000,
  },
];

const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const clearInputs = document.getElementById("clearInputs");
const filterNamesButton = document.getElementById("filterNames");
const sortByAgeButton = document.getElementById("sortByAge");
const sortBySalaryButton = document.getElementById("sortBySalary");
const display = document.getElementById("display");
const resultMessage = document.getElementById("resultMessage");

const displayWorker = (workerList) => {
  display.innerHTML = "";

  if (workerList.length === 0) {
    display.innerHTML = '<tr><td class="empty-row" colspan="6">No people found. Try another name.</td></tr>';
    return;
  }

  workerList.forEach((item, index) => {
    display.innerHTML += `<tr>
            <th scope="row">${index + 1}</th>
            <td>${item.firstName}</td>
            <td>${item.lastName}</td>
            <td>${item.email}</td>
            <td>${item.age}</td>
            <td>${item.salary}</td>
        </tr>`;
  });
};

const sumSalary = (workerList) => {
  return workerList.reduce((total, item) => {
    return total + item.salary;
  }, 0);
};

const showTotalSalary = (workerList) => {
  resultMessage.innerHTML = `<p>${sumSalary(workerList).toLocaleString()}</p>`;
};

const getFilteredWorkers = () => {
  const firstName = firstNameInput.value.trim().toLowerCase();
  const lastName = lastNameInput.value.trim().toLowerCase();

  return workers.filter((item) => {
    return (
      item.firstName.toLowerCase().includes(firstName) &&
      item.lastName.toLowerCase().includes(lastName)
    );
  });
};

const filterName = () => {
  const filteredWorkers = getFilteredWorkers();
  displayWorker(filteredWorkers);
  showTotalSalary(filteredWorkers);
};

const sortWorkersByAge = () => {
  const sortedWorkers = getFilteredWorkers().sort((a, b) => a.age - b.age);
  displayWorker(sortedWorkers);
  showTotalSalary(sortedWorkers);
};

const sortWorkersBySalary = () => {
  const sortedWorkers = getFilteredWorkers().sort((a, b) => a.salary - b.salary);
  displayWorker(sortedWorkers);
  showTotalSalary(sortedWorkers);
};

firstNameInput.oninput = filterName;
lastNameInput.oninput = filterName;
filterNamesButton.onclick = filterName;
sortByAgeButton.onclick = sortWorkersByAge;
sortBySalaryButton.onclick = sortWorkersBySalary;
clearInputs.onclick = () => {
  firstNameInput.value = "";
  lastNameInput.value = "";
  filterName();
};

displayWorker(workers);
showTotalSalary(workers);
