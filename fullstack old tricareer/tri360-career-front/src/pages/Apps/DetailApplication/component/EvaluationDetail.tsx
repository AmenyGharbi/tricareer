import { useState } from 'react';
import AnimateHeight from 'react-animate-height';
import Countdown, { zeroPad } from 'react-countdown';
import { useDispatch, useSelector } from 'react-redux';
import IconSquareRotated from '../../../../components/Icon/IconSquareRotated';

const EvaluationDetail = ({ record }: any) => {
  const dispatch = useDispatch();
  const [activeSessionId, setactiveSessionId] = useState<boolean>(false);
  console.log(record);
  const toggleQuestion = () => {
    setactiveSessionId(!activeSessionId);
  };

  const getStars = (count: number): boolean[] => {
    return new Array(count).fill(true);
  };

  return (
    <div className=" w-full">
      <div className="flex items-center space-x-3">
        <h5 className="text-sm font-medium text-[#e95f2b]">Evaluations</h5>
        <div className="flex items-center">
          {getStars(record.evaNote).map((_, i) => (
            <svg key={i} className="w-5 h-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.418c.969 0 1.371 1.24.588 1.81l-3.571 2.595a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.571-2.595a1 1 0 00-1.176 0l-3.571 2.595c-.785.57-1.84-.197-1.54-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.098 9.398c-.783-.57-.38-1.81.588-1.81h4.418a1 1 0 00.95-.69l1.286-3.97z" />
            </svg>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-top space-x-2 ">
        <div className="text-sm font-medium text-gray-600">Commentaire :</div>
        <div className="text-xs font-medium text-gray-500 relative-top whitespace-normal ">{record.evaCommentaire}</div>
      </div>

      <div className="responsive border border-gray-200 rounded-md overflow-hidden mt-4 ">
        <button type="button" className="flex items-center justify-between w-full px-4 py-3 bg-gray-100  hover:bg-red-100 focus:outline-none" onClick={() => toggleQuestion()}>
          <span className="text-sm text-gray-500">Detail Evalutaion</span>
          <span className="text-sm font-medium text-gray-500">
            <div className="text-base font-medium text-[#e95f2b] ">
              Durée: <Countdown autoStart={false} date={Date.now() + 2000 * 1000} renderer={renderer}></Countdown>
            </div>
          </span>
        </button>

        <AnimateHeight duration={700} height={activeSessionId === true ? 'auto' : 0}>
          <div className="p-4 bg-gray-50">
            <ul role="list" className="divide-y divide-gray-100">
              {record &&
                record.comments.map((c: any, index: any) => (
                  <li key={index} className="flex justify-between gap-x-6 py-2">
                    <div className="flex items-top space-x-2 ">
                      <div className="flex items-center  t ">
                        {' '}
                        <IconSquareRotated className="fill-warning text-warning w-3 h-3  " />
                      </div>
                      <div className="text-gray-500 text-xs font-medium relative-top whitespace-normal "> {c.text} </div>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        </AnimateHeight>
      </div>
    </div>
  );
};

export default EvaluationDetail;

const renderer = ({ minutes, seconds, completed }: any) => {
  return zeroPad(minutes) === '00' ? (
    <span>{zeroPad(seconds)}s</span>
  ) : (
    <span>
      {zeroPad(minutes)}m:{zeroPad(seconds)}s{' '}
    </span>
  );
};
