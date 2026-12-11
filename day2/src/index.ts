import { parseFileIntoArrayOfLines } from '../../utils'
const dataFolder = '/mnt/c/Users/joshs/code/advent-of-code-2026-data/day2/data'

const LOGGING = false

export async function solution ( filename : string, partNumber: number) {
    let result: number = 0
    let waypointPattern = ["r", "o", "y", "g", "b", "v"]

    let currentIndex = 0
    // Find index of the letter to travel to.  If the index is less than the current location, 
    // add waypointPattern.length and then subtract current location
    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let instructions = fileLines[0]
    for (let i = 0; i < instructions.length; i++) {   
        let nextPosition = waypointPattern.indexOf(instructions[i])
        let distanceTraveled = nextPosition - currentIndex
        if (distanceTraveled <= 0) distanceTraveled += waypointPattern.length
        // console.log(`currently at ${currentIndex}, traveling to ${nextPosition}, distance to travel: ${distanceTraveled}`)
        currentIndex = nextPosition
        result += distanceTraveled
    }

    return result
}

export async function solutionPartTwo ( filename : string) {
    let result: number = 0
    let waypointPattern = ["r", "o", "y", "g", "b", "v"]

    // Create a map of the remaining letters in the pattern
    // Create a mapping of how far each letter is from each other.
    // Using the current location, check the furthest locations remaining.  Add that to the string and then decrement by 1.
    // If a particular letter is no longer remaining, remove that from the distance mapping for performance?

    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let instructions = fileLines[0]
    let remainingWaypoints = new Map()
    for (let i = 0; i < instructions.length; i++) {  
        let waypointId = instructions[i]

        if (!remainingWaypoints.has(waypointId)) {
            remainingWaypoints.set(waypointId, 1)
        } else {
            remainingWaypoints.set(waypointId, remainingWaypoints.get(waypointId) + 1)
        }
    }
    console.log(remainingWaypoints)

    let waypointDistanceMap = new Map()
    for (let i = 0; i < waypointPattern.length; i++) {  
        let nextPosition = waypointPattern.indexOf(instructions[i])
        let distanceTraveled = nextPosition - i
        if (distanceTraveled <= 0) distanceTraveled += waypointPattern.length
        // console.log(`currently at ${currentIndex}, traveling to ${nextPosition}, distance to travel: ${distanceTraveled}`)
        waypointDistanceMap
        result += distanceTraveled
    }

    // let currentIndex = 0
    // // Find index of the letter to travel to.  If the index is less than the current location, 
    // // add waypointPattern.length and then subtract current location
    // let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    // let instructions = fileLines[0]
    // for (let i = 0; i < instructions.length; i++) {   
    //     let nextPosition = waypointPattern.indexOf(instructions[i])
    //     let distanceTraveled = nextPosition - currentIndex
    //     if (distanceTraveled <= 0) distanceTraveled += waypointPattern.length
    //     // console.log(`currently at ${currentIndex}, traveling to ${nextPosition}, distance to travel: ${distanceTraveled}`)
    //     currentIndex = nextPosition
    //     result += distanceTraveled
    // }

    return result
}

// async function findDistanceBetweenLists(firstList: Array<number>, secondList: Array<number>) {
//     let totalDistance: number = 0
//     for (let i = 0; i < firstList.length; i++) {
//         totalDistance += Math.abs(secondList[i] - firstList[i])
//     }
//     return totalDistance
// }

// solution(dataFolder + '/tests/input4.txt', 1)
// solution(dataFolder + '/input.txt', 1)

solutionPartTwo(dataFolder + '/tests/part2/input.txt', 2)
// solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
