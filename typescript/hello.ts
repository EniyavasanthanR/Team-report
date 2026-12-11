function displayGeneric<T>(value: T): void {
    console.log(value);
}

displayGeneric<string>("Hello");
displayGeneric<number>(100);
displayGeneric<boolean>(true);