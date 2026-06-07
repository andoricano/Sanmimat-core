// @ts-ignore
import * as readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { SanmimatBoard } from './sanmimatBoard.ts';

async function startCliGame(): Promise<void> {
    const board = new SanmimatBoard(3, 3, 3, 0);
    
    // Node.js 공식 내장 동기 입력 인터페이스 생성
    const rl = readline.createInterface({ input, output });

    while (true) {
        console.clear();
        const matrix = board.getBoardState();

        console.log('    0 1 2');
        for (let r = 0; r < matrix.length; r++) {
            let rowStr = `${r} `;
            for (let c = 0; c < matrix[r].length; c++) {
                rowStr += ` ${matrix[r][c].color}`;
            }
            console.log(rowStr);
        }

        // 안전하게 사용자 입력 대기 (EAGAIN 에러 원천 차단)
        const userInput = await rl.question('\ninput [r][c] (ex: 0 1, or "q" to quit) : ');
        const trimmedInput = userInput.trim();

        if (trimmedInput.toLowerCase() === 'q') {
            console.log('게임이 종료되었습니다.');
            break;
        }

        const coords = trimmedInput.split(/\s+/);
        if (coords.length !== 2) {
            await rl.question('잘못된 입력입니다. "행 열" 형태로 입력해주세요. (엔터 치면 계속)');
            continue;
        }

        const r = parseInt(coords[0], 10);
        const c = parseInt(coords[1], 10);

        if (isNaN(r) || isNaN(c) || r < 0 || r >= 3 || c < 0 || c >= 3) {
            await rl.question('0에서 2 사이의 정확한 숫자를 입력해주세요. (엔터 치면 계속)');
            continue;
        }

        board.crossFlip(r, c);
    }

    rl.close();
}

// 비동기 함수 실행
startCliGame();