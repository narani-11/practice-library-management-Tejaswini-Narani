class LibraryItem {
    constructor(title, id) {
        this.title = title;
        this.id = id;
        this.isAvailable = true;
    }
    checkOut() {
        if(this.isAvailable) {
            this.isAvailable = false;
            console.log(`Thank you for checking out ${this.title}.  It will be due back in two weeks.`);
        } else {
            console.log(`${this.title} is currently not available.`)
        }
    }
    returnItem() {
        if(!this.isAvailable) {
            this.isAvailable = true;
            console.log(`Thank you for returning ${this.title}.`);
        } else {
            console.log(`${this.title} is currently not checked out.`)
        }
    }
}
class Book extends LibraryItem {
    constructor (title, id, author, genre) {
        super (title, id);
        this.author = author;
        this.genre = genre;
    }
}
class DVD extends LibraryItem {
    constructor (title, id, director, duration) {
        super (title, id);
        this.director = director;
        this.duration = duration;
    }
}
class Magazine extends LibraryItem {
    constructor (title, id, pubilsher, issueNumber) {
        super (title, id);
        this.pubilsher = pubilsher;
        this.issueNumber = issueNumber;
    }
}


























