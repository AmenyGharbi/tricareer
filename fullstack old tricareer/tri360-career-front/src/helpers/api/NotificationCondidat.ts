// signalRService.js
import * as signalR from '@microsoft/signalr';
import { useDispatch } from 'react-redux';
import { fetchNotif } from '../../Redux/actions';

const connection = new signalR.HubConnectionBuilder().withUrl('http://localhost:5143/hub/notificationhub').withAutomaticReconnect().configureLogging(signalR.LogLevel.Information).build();

connection.start();

export const starthub = () => {
  const dispatch = useDispatch();
  connection.on('ReceiveCondidatePosting', (candidateName) => {
    dispatch(fetchNotif(candidateName));
  });
};

export const SendApp = (data: any) => {
  connection.invoke('SendondidatePostingNotification', data).catch((err) => console.error(err));
};
