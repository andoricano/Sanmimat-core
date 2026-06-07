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
    private targetNumber: number;

    constructor(width: number, height: number, colorCount: number, targetNumber: number) {
        this.width = width;
        this.height = height;
        this.colorCount = colorCount;
        this.targetNumber = targetNumber % colorCount;
        this.matrix = this.initializeBoard();
        this.shuffle();

    }

    /**
     * 보드를 생성하고 초기 타겟 색상으로 채운 뒤 무작위로 섞습니다.
     */
    private initializeBoard(): ISanmimatBlock[][] {
        const board: ISanmimatBlock[][] = [];
        for (let r = 0; r < this.height; r++) {
            const rowPieces: ISanmimatBlock[] = [];
            for (let c = 0; c < this.width; c++) {
                rowPieces.push({ row: r, col: c, color: this.targetNumber });
            }
            board.push(rowPieces);
        }
        return board;
    }

    /**
     * 현재 보드의 모든 블록 상태를 처음 생성되었던 무작위 섞기 상태로 되돌립니다.
     */
    public resetBoard(): void {
        for (let r = 0; r < this.height; r++) {
            for (let c = 0; c < this.width; c++) {
                this.matrix[r][c].color = this.targetNumber;
            }
        }
        this.shuffle();
    }

    /**
     * 지정된 행(r)과 열(c)에 위치한 모든 블록의 색상을 변경합니다.
     * 선택된 블록을 중심으로 십자 형태의 모든 블록 색상 값이 1 증가하며,
     * 값이 colorCount와 같아지면 0으로 순환합니다.
     * * @param r - 기준이 되는 블록의 행 인덱스 (Row)
     * @param c - 기준이 되는 블록의 열 인덱스 (Column)
     */
    public crossFlip(r: number, c: number): void {
        if (r < 0 || r >= this.height || c < 0 || c >= this.width) {
            return;
        }

        for (let i = 0; i < this.width; i++) {
            const block = this.matrix[r][i];
            block.color = (block.color + 1) % this.colorCount;
        }

        for (let i = 0; i < this.height; i++) {
            if (i === r) continue;
            const block = this.matrix[i][c];
            block.color = (block.color + 1) % this.colorCount;
        }
    }



    private shuffle(): void {
        const shuffleCount = this.width * this.height * this.colorCount;

        for (let i = 0; i < shuffleCount; i++) {
            const randomRow = Math.floor(Math.random() * this.height);
            const randomCol = Math.floor(Math.random() * this.width);

            this.crossFlip(randomRow, randomCol);
        }

        if (!this.checkVerification()) {
            this.shuffle();
        }
    }

    private checkVerification(): boolean {
        const referenceColor = this.matrix[0][0].color;

        for (let r = 0; r < this.height; r++) {
            for (let c = 0; c < this.width; c++) {
                if (this.matrix[r][c].color !== referenceColor) {
                    return true;
                }
            }
        }

        return false;
    }
    
    
    /**
     * 현재 보드의 상태(행렬)를 복사하여 반환합니다.
     */
    public getBoardState(): ISanmimatBlock[][] {
        return this.matrix.map(row => row.map(block => ({ ...block })));
    }
}