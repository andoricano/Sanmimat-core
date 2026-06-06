/**
 * Copyright 2026 andoricano
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

export interface ISanmimatBlock {
    row: number;
    col: number;
    color: number;
}
export class SanmimatBoard {
    private matrix: ISanmimatBlock[][];
    private width: number;
    private height: number;
    private colorCount: number;

    constructor(width: number, height: number, colorCount: number) {
        this.width = width;
        this.height = height;
        this.colorCount = colorCount;
        this.matrix = this.initializeBoard();
    }

    private initializeBoard(): ISanmimatBlock[][] {
        const board: ISanmimatBlock[][] = [];
        for (let r = 0; r < this.height; r++) {
            const rowPieces: ISanmimatBlock[] = [];
            for (let c = 0; c < this.width; c++) {
                rowPieces.push({ row: r, col: c, color: 0 });
            }
            board.push(rowPieces);
        }
        return board;
    }

    public getBoardState(): ISanmimatBlock[][] {
        return this.matrix;
    }

    public getColorCount(): number {
        return this.colorCount;
    }
}