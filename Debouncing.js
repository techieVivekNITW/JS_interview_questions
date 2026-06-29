function printHello(){
    console.log("Hello world")
}

function debouncedVersion(fn,delay){
    let timerId

    return function(...args){
        clearTimeout(timerId)
        timerId=setTimeout(()=>{
            fn(...args)
        }, delay)
    }
}

const debouncedHello=debouncedVersion(printHello, 2000)

debouncedHello()
debouncedHello()
debouncedHello()
debouncedHello()
debouncedHello()