print("Creating a db.");
use("bookstore");

print("Task 1. Data Generation");
db.books.insertMany([
    // ── Programming ──────────────────────────────────────────
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Programming",
        price: 35,
        in_stock: true,
        published_year: 2008,
        rating: 4.8
    },
    {
        title: "The Pragmatic Programmer",
        author: "David Thomas",
        category: "Programming",
        price: 45,
        in_stock: true,
        published_year: 2019,
        rating: 4.9
    },
    {
        title: "You Don't Know JS",
        author: "Kyle Simpson",
        category: "Programming",
        price: 28,
        in_stock: true,
        published_year: 2015,
        rating: 4.6
    },
    {
        title: "JavaScript: The Good Parts",
        author: "Douglas Crockford",
        category: "Programming",
        price: 30,
        in_stock: false,
        published_year: 2008,
        rating: 4.4
    },
    {
        title: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        category: "Programming",
        price: 25,
        in_stock: true,
        published_year: 2018,
        rating: 4.5
    },
    {
        title: "Python Crash Course",
        author: "Eric Matthes",
        category: "Programming",
        price: 38,
        in_stock: true,
        published_year: 2019,
        rating: 4.7
    },
    {
        title: "Automate the Boring Stuff with Python",
        author: "Al Sweigart",
        category: "Programming",
        price: 20,
        in_stock: true,
        published_year: 2020,
        rating: 4.6
    },
    {
        title: "Head First Design Patterns",
        author: "Eric Freeman",
        category: "Programming",
        price: 55,
        in_stock: true,
        published_year: 2021,
        rating: 4.7
    },

    // ── Data Science ─────────────────────────────────────────
    {
        title: "Python for Data Analysis",
        author: "Wes McKinney",
        category: "Data Science",
        price: 50,
        in_stock: true,
        published_year: 2022,
        rating: 4.7
    },
    {
        title: "Hands-On Machine Learning",
        author: "Aurélien Géron",
        category: "Data Science",
        price: 65,
        in_stock: true,
        published_year: 2022,
        rating: 4.9
    },
    {
        title: "Deep Learning",
        author: "Ian Goodfellow",
        category: "Data Science",
        price: 75,
        in_stock: false,
        published_year: 2016,
        rating: 4.8
    },
    {
        title: "Statistics for Data Science",
        author: "Peter Bruce",
        category: "Data Science",
        price: 42,
        in_stock: true,
        published_year: 2020,
        rating: 4.5
    },
    {
        title: "Feature Engineering for ML",
        author: "Alice Zheng",
        category: "Data Science",
        price: 40,
        in_stock: true,
        published_year: 2018,
        rating: 4.4
    },
    {
        title: "Data Science from Scratch",
        author: "Joel Grus",
        category: "Data Science",
        price: 35,
        in_stock: true,
        published_year: 2019,
        rating: 4.3
    },

    // ── Databases ────────────────────────────────────────────
    {
        title: "MongoDB: The Definitive Guide",
        author: "Kristina Chodorow",
        category: "Databases",
        price: 45,
        in_stock: true,
        published_year: 2019,
        rating: 4.6
    },
    {
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        category: "Databases",
        price: 60,
        in_stock: true,
        published_year: 2017,
        rating: 4.9
    },
    {
        title: "SQL Performance Explained",
        author: "Markus Winand",
        category: "Databases",
        price: 30,
        in_stock: false,
        published_year: 2012,
        rating: 4.7
    },
    {
        title: "Redis in Action",
        author: "Josiah Carlson",
        category: "Databases",
        price: 38,
        in_stock: true,
        published_year: 2013,
        rating: 4.5
    },
    {
        title: "PostgreSQL: Up and Running",
        author: "Regina Obe",
        category: "Databases",
        price: 42,
        in_stock: true,
        published_year: 2017,
        rating: 4.4
    },

    // ── DevOps ───────────────────────────────────────────────
    {
        title: "The DevOps Handbook",
        author: "Gene Kim",
        category: "DevOps",
        price: 48,
        in_stock: true,
        published_year: 2016,
        rating: 4.8
    },
    {
        title: "Kubernetes in Action",
        author: "Marko Lukša",
        category: "DevOps",
        price: 55,
        in_stock: true,
        published_year: 2018,
        rating: 4.7
    },
    {
        title: "Docker Deep Dive",
        author: "Nigel Poulton",
        category: "DevOps",
        price: 22,
        in_stock: true,
        published_year: 2023,
        rating: 4.5
    },
    {
        title: "Terraform: Up and Running",
        author: "Yevgeniy Brikman",
        category: "DevOps",
        price: 52,
        in_stock: false,
        published_year: 2022,
        rating: 4.6
    },

    // ── Security ─────────────────────────────────────────────
    {
        title: "The Web Application Hacker's Handbook",
        author: "Dafydd Stuttard",
        category: "Security",
        price: 60,
        in_stock: true,
        published_year: 2011,
        rating: 4.7
    },
    {
        title: "Hacking: The Art of Exploitation",
        author: "Jon Erickson",
        category: "Security",
        price: 45,
        in_stock: true,
        published_year: 2008,
        rating: 4.5
    },
    {
        title: "The Hardware Hacker",
        author: "Andrew Huang",
        category: "Security",
        price: 35,
        in_stock: false,
        published_year: 2017,
        rating: 4.2
    },

    // ── Architecture ─────────────────────────────────────────
    {
        title: "Clean Architecture",
        author: "Robert C. Martin",
        category: "Architecture",
        price: 40,
        in_stock: true,
        published_year: 2017,
        rating: 4.7
    },
    {
        title: "Domain-Driven Design",
        author: "Eric Evans",
        category: "Architecture",
        price: 55,
        in_stock: true,
        published_year: 2003,
        rating: 4.8
    },
    {
        title: "Building Microservices",
        author: "Sam Newman",
        category: "Architecture",
        price: 58,
        in_stock: true,
        published_year: 2021,
        rating: 4.6
    },
    {
        title: "Patterns of Enterprise Application Architecture",
        author: "Martin Fowler",
        category: "Architecture",
        price: 52,
        in_stock: false,
        published_year: 2002,
        rating: 4.5
    }
]);

print(`Inserted ${db.books.countDocuments()}`)

print("Task 2. CRUD Operations")
print("Create:")
db.books.insertMany([
    {
        title: "Refactoring",
        author: "Martin Fowler",
        category: "Programming",
        price: 47,
        in_stock: true,
        published_year: 2018,
        rating: 4.8
    },
    {
        title: "The Art of Computer Programming Vol. 1",
        author: "Donald Knuth",
        category: "Programming",
        price: 85,
        in_stock: true,
        published_year: 2011,
        rating: 5.0
    },
    {
        title: "Site Reliability Engineering",
        author: "Betsy Beyer",
        category: "DevOps",
        price: 50,
        in_stock: true,
        published_year: 2016,
        rating: 4.8
    },
    {
        title: "Machine Learning Yearning",
        author: "Andrew Ng",
        category: "Data Science",
        price: 0,
        in_stock: true,
        published_year: 2018,
        rating: 4.7
    },
    {
        title: "Zero Trust Networks",
        author: "Evan Gilman",
        category: "Security",
        price: 48,
        in_stock: true,
        published_year: 2017,
        rating: 4.4
    }
]);

print(`Inserted 5 more books. Now the count is: ${db.books.countDocuments()}`);

print("Read:");

print("Find all books in the \"Programming\" category.");
db.books.find({category: "Programming"});

print(" Books published after 2015.");
db.books.find({published_year: {$gt: 2015}});

print("Find books priced above $40.");
db.books.find({price: {$gt: 40}});

print("Find books currently in stock.");
db.books.find({in_stock: true});

print("Find books written by a specific author.");
db.books.find({author: "Evan Gilman"});

print("Find books with a rating greater than 4.5.");
db.books.find({rating: {$gt: 4.5}});

print("Update:");

print("Change the price of a book.");
db.books.updateOne(
    {title: "Zero Trust Networks"},
    {$set: {price: 10000}}
);
db.books.find({title: "Zero Trust Networks"})

print("Update stock availability.");
db.books.updateOne(
    {title: "Site Reliability Engineering"},
    {$set: {in_stock: false}}
);
db.books.find({title: "Site Reliability Engineering"})

print("Increase the rating of a selected book.");
db.books.updateOne(
    {title: "Machine Learning Yearning"},
    {$inc: {rating: 0.6666}}
);
db.books.find(
    {title: "Machine Learning Yearning"},
    {title: 1, _id: 0, rating: 1})

print("Update publish year of a selected book.");
db.books.updateOne(
    {title: "Site Reliability Engineering"},
    {$inc: {published_year: -2}}
)
db.books.find(
    {title: "Site Reliability Engineering"},
    {title: 1, _id: 0, published_year: 1})

print("Delete:");
db.books.deleteOne({title: "Domain-Driven Design"});
db.books.find({ title: "Domain-Driven Design" })

db.books.deleteOne({author: "Jon Erickson"});
db.books.find({ author: "Jon Erickson" })

print("Task 3. Aggregation Framework");

print("Average book price per category.");
db.books.aggregate([
    {
        $group: {
            _id: "$category",
            average_price: {$avg: "$price"}
        }
    },
    {
        $project: {
            average_price: {$round: ["$average_price", 2]}
    }},
    { $sort: {average_price: -1}}
]);


print("Number of books per category.");
db.books.aggregate([
    {
        $group: {
            _id: "$category",
            book_count: {$sum: 1}
        }
    },
    {$sort: {book_count: -1}}
]);

print("Average rating per category.");
db.books.aggregate([
    {
        $group: {
            _id: "$category",
            average_rating: {$avg: "$rating"}
        }
    },
    {
        $project: {
            average_rating: {$round: ["$average_rating", 2]}
        }
    },
    {$sort: {average_rating: -1}}
]);

print("Top 5 most expensive books.");
db.books.aggregate([
    {$sort: {price: -1}},
    {$limit: 5},
    {
        $project: {
            _id: 0,
            title: 1,
            author: 1,
            price: 1,
            category: 1,
            in_stock: 1,
            published_year: 1,
            rating: 1
        }
    }
]);

print("Task 4. MongoDB Query Optimization");

print("Step 1. Analyze Query Performance:");
db.books.find({
    category: "Programming",
    published_year: {$gte: 2020}
}).explain("executionStats");

print("Step 2. Create an Index:");
db.books.createIndex({
    category: 1,
    published_year: 1
});
db.books.getIndexes();
print("Step 3. Re-run Performance Analysis:");
db.books.find({
    category: "Programming",
    published_year: {$gte: 2020}
}).explain("executionStats");



