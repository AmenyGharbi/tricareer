import { Link } from 'react-router-dom';

type RemarqueProps = {
  user: any;
};

const Remarque = ({ user }: RemarqueProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-2">
      <div className="panel lg:col-span-7 rounded-lg overflow-hidden shadow-lg bg-white border border-gray-200">
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <h5 className="font-semibold text-lg text-red-500">E-mails</h5>
            <Link to={`/apps/mailcandidat/${user?.email}`} className="btn btn-outline-danger p-2 rounded-full">
              Envoyer Mail
            </Link>
          </div>
          <hr className="mb-2" />
          <div className="p-5">{/* Autres champs pour la création d'entretien */}</div>
        </div>
      </div>
    </div>
  );
};

export default Remarque;
