function printVal(){
    console.log("Hello world")
}


function throttledVersion(fn, delay){
    let lastCall=0
    return function(...args){
        if(Date.now()-lastCall<delay){
            return 
        }
        lastCall=Date.now()
        fn(...args)
    }
}

const throttledHello=throttledVersion(printVal,2000)

function check(){
    setInterval(()=>{
        throttledHello()
    },500)
}

check()