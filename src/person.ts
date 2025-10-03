export default class Person {

    name: string;

    constructor(name: string) {
        this.name = name;
    }


    sayMyName() {
        return `My name is ${this.name}.`;
    }
}