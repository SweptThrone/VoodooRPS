const readline = require( "node:readline" )

const rl = readline.createInterface( {
    input: process.stdin,
    output: process.stdout
} )

const WIN = 1
const DRAW = 0
const LOSE = -1

const moveMeta = {
    r: {
        name: "Rock",
        results: [ "Paper, I win!", "Rock, it's a draw!", "Scissors, you win!" ]
    },
    p: {
        name: "Paper",
        results: [ "Scissors, I win!", "Paper, it's a draw!", "Rock, you win!" ]
    },
    s: {
        name: "Scissors",
        results: [ "Rock, I win!", "Scissors, it's a draw!", "Paper, you win!" ]
    }
}

function playRPS( choice ) {    
    const moves = [ "r", "p", "s" ]
    
    let plyMove = 1 << moves.indexOf( choice )
    let cpuMove = 1 << Math.floor( Math.random() * 3 )

    if ( ( plyMove & cpuMove ) != 0 ) {
        return DRAW
    }
    cpuMove = ( ( ( cpuMove & 1 ) == 1 ) ? 0b100 : 0b000 ) | ( cpuMove >>> 1 )
    if ( ( plyMove & cpuMove ) == 0 ) {
        return WIN
    } else {
        return LOSE
    }
}

function ask() {
    rl.question( "> ", function( choice ) {
        choice = choice.toLowerCase()

        if ( choice == "r" || choice == "p" || choice == "s" ) {
            let result = playRPS( choice )
            console.log( `You chose ${ moveMeta[ choice ].name }, I chose ${ moveMeta[ choice ].results[ result + 1 ] }` )
            ask()
        } else if ( choice == "q" || choice == "x" ) {
            process.kill( process.pid )
        } else {
            ask()
        }
    } )
}

ask()