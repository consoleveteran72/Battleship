export class Gameboard {

    constructor() {
        this.board = Array.from({ length: 10 }, () => Array(10).fill(0));;
        this.ships = [];
        this.missedAttacks = [];
        this.sunkships = [];
    }

    PlaceShip(ship, x, y, orientation) {
        this.ships.push(ship);
        if(orientation === 'horizontal') {
            for(let i = 0; i < ship.length; i++) {
                this.board[x][y + i] = ship;
            }
        }
        else if(orientation === 'vertical') {
            for(let i = 0; i < ship.length; i++) {
                this.board[x + i][y] = ship;
            }
        }
        this.ships.push(ship);
    }

    receiveAttack(x, y) {
        if(this.board[x][y] === -1) return false;

        if(this.board[x][y] === 0) {
            this.board[x][y] = -1;
            this.missedAttacks.push([x, y]);
            return false;
        }
        else {
            this.board[x][y].hit();
            if(this.board[x][y].isSunk()) {
                this.sunkships.push(this.board[x][y]);
            }
            this.board[x][y] = 1;
            return true;
        }
    }

    isGameOver() {
        return this.sunkships.length === this.ships.length;
    }
}