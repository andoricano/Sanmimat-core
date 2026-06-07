# Sanmimat-core

This repository contains the core board logic of the Sanmi matrix game. 
It is designed as a pure TypeScript library without UI dependencies, allowing it to be used in both Web (React) and Native (Expo) environments.

## What is Sanmimat?

Sanmimat-core is built on the mechanics of **Modular Arithmetic Matrix Puzzles** (traditionally known as *Lights Out* style puzzles). 

### Game Rules & Mechanics

* **Grid System:** The game board is a 2D matrix of blocks, where each block holds a specific `color` value (ranging from `0` to `colorCount - 1`).
* **Cross-Flip Trigger (The Core Logic):** When a specific block at `(row, col)` is triggered, it flips the state of the **entire row** and the **entire column** in a cross shape ($+$). The intersection point updates only once to ensure consistent state rotation.
* **Modular Arithmetic (State Rotation):** Block values cycle through a modular loop:
  
  $$(color + 1) \pmod{colorCount}$$

  For example, in a 3-color game (`colorCount = 3`), triggering a block advances its state: `0 → 1 → 2 → 0`.

### Puzzle Objective
The external game manager can leverage this core to design various puzzle modes, such as making all blocks uniform to a specific `targetNumber` or clearing the board within a limited number of moves. Because the board state is mathematically deterministic, every scrambled board generated through reverse-triggering is guaranteed to be solvable.

## License

This project is licensed under the Apache License 2.0. See the [LICENSE](LICENSE) file for details.

## File Structure

The core logic consists of exactly two files:

* `sanmimatBoard.ts`: The main class managing board states, movements, and validations.

## How to Use

*(Note: Implementation is in progress. Usage examples will be updated soon.)*