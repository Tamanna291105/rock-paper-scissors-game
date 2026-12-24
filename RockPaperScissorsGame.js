import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rps={
  playerscore:0,
  computerscore:0,
  
  playround(playerchoice){
    const choice = playerchoice?.trim().toLowerCase();
    const choices=["rock","paper","scissors"];
    if (!choices.includes(choice)) {
      return `Invalid choice "${playerchoice}". Enter rock, paper, or scissors.`;
    }
    const computerchoice=choices[Math.floor(Math.random()*choices.length)];
    let roundresult="";
    if(choice=="rock" && computerchoice=="rock")
    {
      roundresult=`Draw! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }
    if(choice=="rock" && computerchoice=="paper")
    {
      this.computerscore++;
      roundresult=`Computer wins! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }
    if(choice=="rock" && computerchoice=="scissors")
    {
      this.playerscore++;
      roundresult=`Player wins! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }

    if(choice=="paper" && computerchoice=="rock")
    {
      this.playerscore++;
      roundresult=`Player wins! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }
    if(choice=="paper" && computerchoice=="paper")
    {
      roundresult=`Draw! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }
    if(choice=="paper" && computerchoice=="scissors")
    {
      this.computerscore++;
      roundresult=`Computer wins! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }

    if(choice=="scissors" && computerchoice=="rock")
    {
      this.computerscore++;
      roundresult=`Computer wins! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }
    if(choice=="scissors" && computerchoice=="paper")
    {
      this.playerscore++;
      roundresult=`Player wins! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }
    if(choice=="scissors" && computerchoice=="scissors")
    {
      roundresult=`Draw! (Computer choice: ${computerchoice}) | Player=${this.playerscore} and Computer=${this.computerscore}`;
    }

    if (this.playerscore >= 10 || this.computerscore >= 10) {
      const finalResult = this.getwinningplayer();
      this.reset();
      return `${roundresult} | Game over. ${finalResult}`;
    }
    return roundresult;
  },

  getwinningplayer(){
      if(this.playerscore>this.computerscore)
      {
        return "Player won.";
      }
      else if(this.playerscore<this.computerscore)
      {
        return "Computer won."; 
      }
      else
      {
        return "Game Drawn.";
      }
  },

  reset(){
    this.playerscore=0;
    this.computerscore=0;
    return "reset";
  }
};

async function startGame()
{
  const r1=readline.createInterface({input,output});
  console.log("Rock Paper Scissors Game: First to 10 wins! Type 'exit' to quit.\n");
  while(true)
  {
    const answer=await r1.question("Enter rock, paper or scissors (or 'exit'): ");
    if(answer.trim().toLowerCase()==='exit')
    {
      console.log("Game exited.");
      break;
    }
    const result=rps.playround(answer);
    console.log(result+'\n');
  }
  r1.close();
}
startGame();