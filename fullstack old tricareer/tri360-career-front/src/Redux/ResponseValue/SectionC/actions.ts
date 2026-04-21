// constants
import { SectionActionTypes } from './constants';



export type SectionActionType = {
    type:
    | SectionActionTypes.SECTION_RESPONSE_SUCCESS
    | SectionActionTypes.SECTION_RESPONSE_ERROR
    | SectionActionTypes.FETCH_SECTION
    | SectionActionTypes.FETCH_SECTIONBYID
    | SectionActionTypes.POST_SECTION
    | SectionActionTypes.PUT_SECTION
    | SectionActionTypes.CURRENT_SECTION_ID
    | SectionActionTypes.DELETE_SECTION
    | SectionActionTypes.FETCH_SECTION_BYEXAMANID
    | SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID;
    payload: {} | string;
};



// common success
export const SectionResponseSuccess = (actionType: string, data: any| {}, msg?: string): SectionActionType => ({
    type: SectionActionTypes.SECTION_RESPONSE_SUCCESS,
    payload: { actionType, data },
});
// common error
export const SectionResponseError = (actionType: string, error: string): SectionActionType => ({
    type: SectionActionTypes.SECTION_RESPONSE_ERROR,
    payload: { actionType, error },
});

// export const ACurrentSectionId = (Data: any): SectionActionType => ({
//     type: SectionActionTypes.CURRENT_SECTION_ID,
//     payload: { Data },
// });

export const AfetchSection = (): SectionActionType => ({
    type: SectionActionTypes.FETCH_SECTION,
    payload: {},
});

export const AfetchSectionByid = (IdSection : any): SectionActionType => ({
    type: SectionActionTypes.FETCH_SECTIONBYID,
    payload: {IdSection},
});

export const AfetchSectionByidExaman = (ExamanId : any): SectionActionType => ({
    type: SectionActionTypes.FETCH_SECTION_BYEXAMANID,
    payload: {ExamanId},
});

export const AfetchSectiondISPOByidExaman = (ExamanId : any): SectionActionType => ({
    type: SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID,
    payload: {ExamanId},
});

export const ApostSection = (Data: any): SectionActionType => ({
    type: SectionActionTypes.POST_SECTION,
    payload: { Data },
});

export const AputSection = (Data: any): SectionActionType => ({
    type: SectionActionTypes.PUT_SECTION,
    payload: {Data},
});

export const ADeleteSection = (Sectionid: any): SectionActionType => ({
    type: SectionActionTypes.DELETE_SECTION,
    payload: { Sectionid },
});
