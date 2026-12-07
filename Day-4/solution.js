const console = require('node:console')
const fs = require('node:fs/promises')

async function readBarcodes() {
    return data = await fs.readFile('./INPUT.txt', { encoding: 'utf-8' })
}

function matchesPattern(barcode, distance) {
    for (let i = 0; i < distance; i++) {
        let expected
        for (let j = i; j < barcode.length; j += distance) {
            const char = barcode[j]
            if (char === '?') continue
            if (expected === undefined) expected = char
            else if (char !== expected) return false
        }
    }
    return true
}

function countBarcodeInstructions(barcode) {
    let distance = 1
    while (distance <= barcode.length) {
        if (matchesPattern(barcode, distance)) return distance
        distance++
    }
    return barcode.length
}

// Puzzle 1 SOLUTION
// Time Complexity O(n * m^2) where n is the number of barcodes
// and m is the number of characters in each barcode.
async function puzzle1() {
    try {
        console.time('timer1')
        const data = await readBarcodes()
        barcodesArray = data.trim().split('\n')
        let instructions = 0
        for (const barcode of barcodesArray) {
            instructions += countBarcodeInstructions(barcode)
        }
        console.log(instructions)
        console.timeEnd('timer1')
        return instructions
    } catch (err) {
        console.error(err)
    }
}

// Puzzle 2 SOLUTION
// Time Complexity: O((n * m)^2)
async function puzzle2() {
    try {
        console.time('timer2')
        const data = await readBarcodes()
        const barcode = data.replaceAll('\n', "")
        let instructions = countBarcodeInstructions(barcode)
        console.log(instructions)
        console.timeEnd('timer2')
        return instructions
    } catch (err) {
        console.error(err)
    }
}

puzzle1()
puzzle2()
