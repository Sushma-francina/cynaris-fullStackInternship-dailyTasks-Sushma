
// 1. Course dataset
const courses = [
    {
        id: 1,
        name: "Java Programming",
        category: "Programming",
        price: 1500
    },
    {
        id: 2,
        name: "Web Development",
        category: "Programming",
        price: 2000
    },
    {
        id: 3,
        name: "UI/UX Design",
        category: "Design",
        price: 1200
    },
    {
        id: 4,
        name: "Data Analytics",
        category: "Data",
        price: 1800
    },
    {
        id: 5,
        name: "Python Programming",
        category: "Programming",
        price: 1700
    },
    {
        id: 6,
        name: "Graphic Design",
        category: "Design",
        price: 1000
    }
];

// 2. Object destructuring
const { name: firstCourseName, price: firstCoursePrice } = courses[0];

console.log(`First course: ${firstCourseName}`);
console.log(`Price: ₹${firstCoursePrice}`);

// 3. Array destructuring
const [firstCourse, secondCourse] = courses;

console.log(firstCourse.name);
console.log(secondCourse.name);

// 4. Select HTML elements
const courseContainer = document.getElementById("courseContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const courseCount = document.getElementById("courseCount");
const totalPrice = document.getElementById("totalPrice");

// 5. Display courses using map()
const displayCourses = (courseList) => {

    courseContainer.innerHTML = courseList.map(({ id, name, category, price }) => `
        <article class="course-card">
            <h3>${name}</h3>
            <p>Category: ${category}</p>
            <p>Price: ₹${price}</p>
            <button class="enroll-btn" data-id="${id}">
                Enroll
            </button>
        </article>
    `).join("");

    // 6. Calculate total using reduce()
    const total = courseList.reduce((sum, course) => {
        return sum + course.price;
    }, 0);

    // 7. Update course count and total price
    courseCount.textContent = `Total Courses: ${courseList.length}`;
    totalPrice.textContent = `Total Price: ₹${total}`;
};

// 8. Filter courses using filter()
const filterCourses = () => {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredCourses = courses.filter(course => {

        const matchesSearch = course.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            course.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayCourses(filteredCourses);
};

// 9. Event listeners
searchInput.addEventListener("input", filterCourses);

categoryFilter.addEventListener("change", filterCourses);

// 10. Interactive button using event delegation
courseContainer.addEventListener("click", (event) => {

    const button = event.target.closest(".enroll-btn");

    if (!button) return;

    const courseId = Number(button.dataset.id);

    const selectedCourse = courses.find(
        course => course.id === courseId
    );

    if (selectedCourse) {
        alert(`You selected ${selectedCourse.name}!`);
    }
});

// 11. Initial display
displayCourses(courses);
