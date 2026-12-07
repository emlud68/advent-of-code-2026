const console = require('node:console')
const fs = require('node:fs/promises')

async function readButtons() {
    const data = await fs.readFile('./INPUT.txt', { encoding: 'utf-8' })
    return data.trim().split(" ")
}

function modifyValueOnButtonPress(value, button) {
    switch (true) {
        case /\[\d+\]/.test(button):
            if (value > 0)
                return Number(String(value) + button.slice(1, button.length - 1))
            else return Number(button.slice(1, button.length - 1))
        case /\[\*\d+\]/.test(button):
            return value * Number(button.slice(2, button.length - 1))
        case /\[\/\d+\]/.test(button):
            return Math.floor(
                value / Number(button.slice(2, button.length - 1))
            )
        case /\[\d+->\d+\]/.test(button):
            const numbers = button.match(/\d+/g)
            const format = String(value).replaceAll(numbers[0], numbers[1])
            return Number(format)
        case /\[oct\]/.test(button):
            return Number(value.toString(8))
        case /\[bksp\]/.test(button):
            if (value < 10) return 0
            return Number(String(value).slice(0, -1))
        default:
            throw new Error('invalid input')
    }
}

function buttonSequenceFrom0(buttons) {
    let value = 0
    for (const button of buttons) {
        value = modifyValueOnButtonPress(value, button)
    }
    return value
}

// Puzzle 1 SOLUTION
// Time complexity O(n²)
async function puzzle1() {
    try {
        console.time('timer1')
        const buttonsArray = await readButtons()
        const numbersHashMap = new Set()
        for (const a of buttonsArray) {
            const temp = buttonSequenceFrom0(['[9]', a])
            numbersHashMap.add(temp)
            for (const b of buttonsArray) {
                const temp = buttonSequenceFrom0(['[9]', a, b])
                numbersHashMap.add(temp)
            }
        }
        for (const a of buttonsArray) {
            const temp = buttonSequenceFrom0(['[2]', a])
            numbersHashMap.add(temp)
            for (const b of buttonsArray) {
                const temp = buttonSequenceFrom0(['[2]', a, b])
                numbersHashMap.add(temp)
            }
        }
        for (const a of buttonsArray) {
            const temp = buttonSequenceFrom0(['[0->3]', a])
            numbersHashMap.add(temp)
            for (const b of buttonsArray) {
                const temp = buttonSequenceFrom0(['[0->3]', a, b])
                numbersHashMap.add(temp)
            }
        }
        
        let sum = 0
        for (const number of numbersHashMap) {
            sum += number
        }
        console.log(sum)
        console.timeEnd('timer1')
        return sum
    } catch (err) {
        console.error(err)
    }
}

// Puzzle 2 SOLUTION
// Time complexity Θ(V * B), where V is the number of possible states 
// and B is the number of available buttons.
async function puzzle2() {
    try {
        console.time('timer2')
        const buttonsArray = await readButtons()
        const visited = new Set([0])
        const queue = [0]
        // Breadth-first search
        while (queue.length > 0) {
            const current = queue.shift()
            for (const button of buttonsArray) {
                const next = modifyValueOnButtonPress(current, button)
    
                if (next > 9999) continue
                if (visited.has(next)) continue
    
                visited.add(next)
                queue.push(next)
            }
        }

        let sum = 0
        for (const number of visited) {
            sum += number
        }
        console.log(sum)
        console.timeEnd('timer2')
        return sum
    } catch (err) {
        console.error(err)
    }
}

puzzle1()
puzzle2()
