import { APICore } from './apiCore';

const api = new APICore();

const BASE_URL="/api/Sections"

function AfetchSection() {
    return api.getData(BASE_URL);
}

function APostSection(Section : any) {
    return api.create(BASE_URL , Section);
}
function APutSection(Section : any) {
    return api.putSimple(BASE_URL , Section);
}

function Agetsectionbyid(Sectionid : any) {
    return api.getById(BASE_URL , Sectionid);
}

function   ADeleteSection(Sectionid : number) {
    return api.delete(`${BASE_URL}/${Sectionid}`);
}

function   AgetsectionbyExamanid(Examanid : any) {
    const baseUrl = '/GetSectionByIdExaman';
    return api.getById(`${BASE_URL}${baseUrl}`, Examanid);
}

function   Agetsectiondispobyexamanid(Examanid : any) {
    const baseUrl = '/GetSectionDisponibleByIdExaman';
    return api.getById(`${BASE_URL}${baseUrl}`, Examanid);
}
export { AfetchSection, APostSection, Agetsectionbyid, APutSection , ADeleteSection ,AgetsectionbyExamanid , Agetsectiondispobyexamanid};
