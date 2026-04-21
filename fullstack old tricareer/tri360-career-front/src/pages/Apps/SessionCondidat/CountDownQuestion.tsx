import { useEffect, useState } from 'react';
import Countdown from 'react-countdown';
import { zeroPad, calcTimeDelta, formatTimeDelta } from 'react-countdown';

type CountDownQuestionProps = {
  timeQuestion: number;

  onchangeTime: (timeResponse: number) => void;
};

const CountDownQuestion = ({ timeQuestion, onchangeTime }: CountDownQuestionProps) => {
  const [time, setTime] = useState<number>(0);

  const onTick = (data: any) => {
    let MillS_QuestionSeconde = timeQuestion;
    let MillS_data = data.seconds * 1000;
    onchangeTime(MillS_QuestionSeconde - MillS_data);
  };

  return <>{<Countdown date={Date.now() + timeQuestion} onMount={onTick} renderer={renderer}></Countdown>}</>;
};

export default CountDownQuestion;

const Completionist = () => <span className="text-base font-bold text-[#e95f2b] ">You are good to go!</span>;

// Renderer callback with condition
const renderer = ({ minutes, seconds, completed }: any) => {
  if (completed) {
    // Render a completed state
    return <Completionist />;
  } else {
    // Render a countdown
    return (
      <span className="text-base font-bold text-[#e95f2b] ">
        {zeroPad(minutes)}:{zeroPad(seconds)}
      </span>
    );
  }
};
