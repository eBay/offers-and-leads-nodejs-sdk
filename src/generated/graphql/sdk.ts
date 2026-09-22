// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { GraphQLClient, type RequestOptions } from 'graphql-request';
import { gql } from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** The base request type for the **acceptOffer** method. This type defines the input information needed for accepting an active offer. This includes the item ID and offer ID associated with the offer being accepted, as well as an optional message accompanying the acceptance that can be used to express appreciation for the buyer or provide additional context. */
export type AcceptOfferInput = {
  /** The unique identifier of the purchasable item for which the offer is being accepted. */
  itemId: string | number;
  /**
   * An optional message to accompany the acceptance of the offer. This message will be visible to the seller and can be used to express appreciation for the buyer or provide additional context.
   * **Maximum length**: 250 characters
   */
  message?: string | null | undefined;
  /** The unique identifier of the offer being accepted. The offer must have 'PENDING' status and the user must be authorized to accept it. */
  offerId: string | number;
};

/** This input type is used to represent the monetary price of an item, listing, offer, etc. */
export type AmountInput = {
  /** A three-letter ISO 4217 code that indicates the currency of the amount in the **value** field. */
  currency: CurrencyAlpha3Code;
  /** The monetary amount, in the currency specified by the **currency** field. */
  value: unknown;
};

/** The base request type for the **buyerNegotiationHistory** query. This type is used to define the filters for the response payload. */
export type BuyerNegotiationHistoryInput = {
  /**
   * This container can be used to specify the filters used for retrieving a buyer's negotiation history. If this container is omitted, the following default filters will be used:
   * - Time window: last **90 days** by most-recent activity
   * - Recent negotiation status: **ACTIONABLE**
   * - Initiator: **BUYER**
   */
  filters?: NegotiationHistoryFilters | null | undefined;
};

/** The base request type for the **counterOffer** mutation. This type defines the input information needed to respond to an active offer with different terms. This includes the item ID and offer ID associated with the offer the buyer wishes to counter, as well as the price and quantity of the counteroffer. An optional message can also be attached to the counteroffer to help explain or justify it. */
export type CounterOfferInput = {
  /** The unique identifier of the purchasable item for which the counteroffer is being made. */
  itemId: string | number;
  /**
   * An optional message that can be used to explain or justify the counteroffer. This message will be visible to the seller and can help provide context for the proposed price or terms.
   * **Maximum length**: 250 characters
   */
  message?: string | null | undefined;
  /** The unique identifier of the existing offer being countered. The offer must have the 'PENDING' status and the user must be authorized to counter it. */
  offerId: string | number;
  /**
   * The price of the counteroffer for the item. This value must be greater than zero and in the item's listing currency.
   * **Note**: If the **quantity** of the item is greater than '1', this value represents the price of one unit, not the entire order.
   */
  proposedPrice: AmountInput;
  /** The number of items being requested in the counteroffer. This value can not exceed the available quantity of the listing. */
  quantity?: number | null | undefined;
};

/** This enumerated type provides supported ISO 3166-1 alpha-2 country codes. */
export type CountryAlpha2Code =
  /** Andorra */
  | 'AD'
  /** United Arab Emirates */
  | 'AE'
  /** Afghanistan */
  | 'AF'
  /** Antigua and Barbuda */
  | 'AG'
  /** Anguilla */
  | 'AI'
  /** Albania */
  | 'AL'
  /** Armenia */
  | 'AM'
  /** Angola */
  | 'AO'
  /** Antarctica */
  | 'AQ'
  /** Argentina */
  | 'AR'
  /** American Samoa */
  | 'AS'
  /** Austria */
  | 'AT'
  /** Australia */
  | 'AU'
  /** Aruba */
  | 'AW'
  /** Aland Islands */
  | 'AX'
  /** Azerbaijan */
  | 'AZ'
  /** Bosnia and Herzegovina */
  | 'BA'
  /** Barbados */
  | 'BB'
  /** Bangladesh */
  | 'BD'
  /** Belgium */
  | 'BE'
  /** Burkina Faso */
  | 'BF'
  /** Bulgaria */
  | 'BG'
  /** Bahrain */
  | 'BH'
  /** Burundi */
  | 'BI'
  /** Benin */
  | 'BJ'
  /** Saint Barthélemy */
  | 'BL'
  /** Bermuda */
  | 'BM'
  /** Brunei Darussalam */
  | 'BN'
  /** Bolivia */
  | 'BO'
  /** Bonaire, Sint Eustatius and Saba */
  | 'BQ'
  /** Brazil */
  | 'BR'
  /** Bahamas */
  | 'BS'
  /** Bhutan */
  | 'BT'
  /** Bouvet Island */
  | 'BV'
  /** Botswana */
  | 'BW'
  /** Belarus */
  | 'BY'
  /** Belize */
  | 'BZ'
  /** Canada */
  | 'CA'
  /** Cocos (Keeling) Islands */
  | 'CC'
  /** Congo, Democratic Republic of the (formerly Zaire) */
  | 'CD'
  /** Central African Republic */
  | 'CF'
  /** Congo, Republic of the */
  | 'CG'
  /** Switzerland */
  | 'CH'
  /** Côte d'Ivoire */
  | 'CI'
  /** Cook Islands */
  | 'CK'
  /** Chile */
  | 'CL'
  /** Cameroon */
  | 'CM'
  /** China */
  | 'CN'
  /** Colombia */
  | 'CO'
  /** Costa Rica */
  | 'CR'
  /** Cabo Verde */
  | 'CV'
  /** Curaçao */
  | 'CW'
  /** Christmas Island */
  | 'CX'
  /** Cyprus */
  | 'CY'
  /** Czechia */
  | 'CZ'
  /** Germany */
  | 'DE'
  /** Djibouti */
  | 'DJ'
  /** Denmark */
  | 'DK'
  /** Dominica */
  | 'DM'
  /** Dominican Republic */
  | 'DO'
  /** Algeria */
  | 'DZ'
  /** Ecuador */
  | 'EC'
  /** Estonia */
  | 'EE'
  /** Egypt */
  | 'EG'
  /** Western Sahara */
  | 'EH'
  /** Eritrea */
  | 'ER'
  /** Spain */
  | 'ES'
  /** Ethiopia */
  | 'ET'
  /** Finland */
  | 'FI'
  /** Fiji */
  | 'FJ'
  /** Falkland Islands (Islas Malvinas) */
  | 'FK'
  /** Micronesia */
  | 'FM'
  /** Faroe Islands */
  | 'FO'
  /** France */
  | 'FR'
  /** Gabon */
  | 'GA'
  /** United Kingdom */
  | 'GB'
  /** Grenada */
  | 'GD'
  /** Georgia */
  | 'GE'
  /** French Guiana */
  | 'GF'
  /** Guernsey */
  | 'GG'
  /** Ghana */
  | 'GH'
  /** Gibraltar */
  | 'GI'
  /** Greenland */
  | 'GL'
  /** Gambia */
  | 'GM'
  /** Guinea */
  | 'GN'
  /** Guadeloupe */
  | 'GP'
  /** Equatorial Guinea */
  | 'GQ'
  /** Greece */
  | 'GR'
  /** South Georgia and the South Sandwich Islands */
  | 'GS'
  /** Guatemala */
  | 'GT'
  /** Guam */
  | 'GU'
  /** Guinea-Bissau */
  | 'GW'
  /** Guyana */
  | 'GY'
  /** Hong Kong */
  | 'HK'
  /** Heard Island and McDonald Islands */
  | 'HM'
  /** Honduras */
  | 'HN'
  /** Croatia */
  | 'HR'
  /** Haiti */
  | 'HT'
  /** Hungary */
  | 'HU'
  /** Indonesia */
  | 'ID'
  /** Ireland */
  | 'IE'
  /** Israel */
  | 'IL'
  /** Isle of Man */
  | 'IM'
  /** India */
  | 'IN'
  /** British Indian Ocean Territory */
  | 'IO'
  /** Iraq */
  | 'IQ'
  /** Iceland */
  | 'IS'
  /** Italy */
  | 'IT'
  /** Jersey */
  | 'JE'
  /** Jamaica */
  | 'JM'
  /** Jordan */
  | 'JO'
  /** Japan */
  | 'JP'
  /** Kenya */
  | 'KE'
  /** Kyrgyzstan */
  | 'KG'
  /** Cambodia */
  | 'KH'
  /** Kiribati */
  | 'KI'
  /** Comoros */
  | 'KM'
  /** Saint Kitts and Nevis */
  | 'KN'
  /** South Korea */
  | 'KR'
  /** Kuwait */
  | 'KW'
  /** Cayman Islands */
  | 'KY'
  /** Kazakhstan */
  | 'KZ'
  /** Laos */
  | 'LA'
  /** Lebanon */
  | 'LB'
  /** Saint Lucia */
  | 'LC'
  /** Liechtenstein */
  | 'LI'
  /** Sri Lanka */
  | 'LK'
  /** Liberia */
  | 'LR'
  /** Lesotho */
  | 'LS'
  /** Lithuania */
  | 'LT'
  /** Luxembourg */
  | 'LU'
  /** Latvia */
  | 'LV'
  /** Libya */
  | 'LY'
  /** Morocco */
  | 'MA'
  /** Monaco */
  | 'MC'
  /** Moldova */
  | 'MD'
  /** Montenegro */
  | 'ME'
  /** Saint Martin (French part) */
  | 'MF'
  /** Madagascar */
  | 'MG'
  /** Marshall Islands */
  | 'MH'
  /** North Macedonia */
  | 'MK'
  /** Mali */
  | 'ML'
  /** Myanmar */
  | 'MM'
  /** Mongolia */
  | 'MN'
  /** Macao */
  | 'MO'
  /** Northern Mariana Islands */
  | 'MP'
  /** Martinique */
  | 'MQ'
  /** Mauritania */
  | 'MR'
  /** Montserrat */
  | 'MS'
  /** Malta */
  | 'MT'
  /** Mauritius */
  | 'MU'
  /** Maldives */
  | 'MV'
  /** Malawi */
  | 'MW'
  /** Mexico */
  | 'MX'
  /** Malaysia */
  | 'MY'
  /** Mozambique */
  | 'MZ'
  /** Namibia */
  | 'NA'
  /** New Caledonia */
  | 'NC'
  /** Niger */
  | 'NE'
  /** Norfolk Island */
  | 'NF'
  /** Nigeria */
  | 'NG'
  /** Nicaragua */
  | 'NI'
  /** Netherlands */
  | 'NL'
  /** Norway */
  | 'NO'
  /** Nepal */
  | 'NP'
  /** Nauru */
  | 'NR'
  /** Niue */
  | 'NU'
  /** New Zealand */
  | 'NZ'
  /** Oman */
  | 'OM'
  /** Panama */
  | 'PA'
  /** Peru */
  | 'PE'
  /** French Polynesia */
  | 'PF'
  /** Papua New Guinea */
  | 'PG'
  /** Philippines */
  | 'PH'
  /** Pakistan */
  | 'PK'
  /** Poland */
  | 'PL'
  /** Saint Pierre and Miquelon */
  | 'PM'
  /** Pitcairn Islands */
  | 'PN'
  /** Puerto Rico */
  | 'PR'
  /** Palestine, State of */
  | 'PS'
  /** Portugal */
  | 'PT'
  /** Palau */
  | 'PW'
  /** Paraguay */
  | 'PY'
  /** Qatar */
  | 'QA'
  /** Réunion */
  | 'RE'
  /** Romania */
  | 'RO'
  /** Serbia */
  | 'RS'
  /** Russian Federation */
  | 'RU'
  /** Rwanda */
  | 'RW'
  /** Saudi Arabia */
  | 'SA'
  /** Solomon Islands */
  | 'SB'
  /** Seychelles */
  | 'SC'
  /** Sweden */
  | 'SE'
  /** Singapore */
  | 'SG'
  /** Saint Helena */
  | 'SH'
  /** Slovenia */
  | 'SI'
  /** Svalbard and Jan Mayen */
  | 'SJ'
  /** Slovakia */
  | 'SK'
  /** Sierra Leone */
  | 'SL'
  /** San Marino */
  | 'SM'
  /** Senegal */
  | 'SN'
  /** Somalia */
  | 'SO'
  /** Suriname */
  | 'SR'
  /** Sao Tome and Principe */
  | 'ST'
  /** El Salvador */
  | 'SV'
  /** Sint Maarten (Dutch part) */
  | 'SX'
  /** Swaziland */
  | 'SZ'
  /** Turks and Caicos Islands */
  | 'TC'
  /** Chad */
  | 'TD'
  /** French Southern Territories */
  | 'TF'
  /** Togo */
  | 'TG'
  /** Thailand */
  | 'TH'
  /** Tajikistan */
  | 'TJ'
  /** Tokelau */
  | 'TK'
  /** Timor-Leste */
  | 'TL'
  /** Turkmenistan */
  | 'TM'
  /** Tunisia */
  | 'TN'
  /** Tonga */
  | 'TO'
  /** Turkey */
  | 'TR'
  /** Trinidad and Tobago */
  | 'TT'
  /** Tuvalu */
  | 'TV'
  /** Taiwan */
  | 'TW'
  /** Tanzania */
  | 'TZ'
  /** Ukraine */
  | 'UA'
  /** Uganda */
  | 'UG'
  /** United States Minor Outlying Islands */
  | 'UM'
  /** United States */
  | 'US'
  /** Uruguay */
  | 'UY'
  /** Uzbekistan */
  | 'UZ'
  /** Vatican City State */
  | 'VA'
  /** Saint Vincent and the Grenadines */
  | 'VC'
  /** Venezuela */
  | 'VE'
  /** British Virgin Islands */
  | 'VG'
  /** Virgin Islands (US) */
  | 'VI'
  /** Viet Nam */
  | 'VN'
  /** Vanuatu */
  | 'VU'
  /** Wallis and Futuna */
  | 'WF'
  /** Samoa */
  | 'WS'
  /** Yemen */
  | 'YE'
  /** Mayotte */
  | 'YT'
  /** South Africa */
  | 'ZA'
  /** Zambia */
  | 'ZM'
  /** Zimbabwe */
  | 'ZW';

/** This enumeration type list the three-letter codes that represent currency types used in countries and territories of the world. */
export type CurrencyAlpha3Code =
  /** This three-letter code indicates the currency is the United Arab Emirates Dirham. */
  | 'AED'
  /** 	United Arab Emirates dirham */
  | 'AFN'
  /** 	Afghan afghani */
  | 'ALL'
  /** 	Albanian lek */
  | 'AMD'
  /** 	Armenian dram */
  | 'AOA'
  /** 	Angolan kwanza */
  | 'ARS'
  /** 	Argentine peso */
  | 'AUD'
  /** 	Australian dollar */
  | 'AWG'
  /** 	Aruban florin */
  | 'AZN'
  /** 	Azerbaijani manat */
  | 'BAM'
  /** 	Bosnia and Herzegovina convertible mark */
  | 'BBD'
  /** 	Barbados dollar */
  | 'BDT'
  /** 	Bangladeshi taka */
  | 'BGN'
  /** 	Bulgarian lev */
  | 'BHD'
  /** 	Bahraini dinar */
  | 'BIF'
  /** 	Burundian franc */
  | 'BMD'
  /** 	Bermudian dollar */
  | 'BND'
  /** 	Brunei dollar */
  | 'BOB'
  /** 	Bolivian Mvdol (funds code) */
  | 'BRL'
  /** 	Brazilian real */
  | 'BSD'
  /** 	Bahamian dollar */
  | 'BTN'
  /** 	Bhutanese ngultrum */
  | 'BWP'
  /** 	Botswana pula */
  | 'BYN'
  /** 	Belarusian ruble */
  | 'BZD'
  /** 	Belize dollar */
  | 'CAD'
  /** 	Canadian dollar */
  | 'CDF'
  /** 	WIR euro (complementary currency) */
  | 'CHF'
  /** 	Unidad de Fomento (funds code) */
  | 'CLP'
  /** 	Chilean peso */
  | 'CNY'
  /** 	Renminbi[6] */
  | 'COP'
  /** 	Unidad de Valor Real (UVR) (funds code)[7] */
  | 'CRC'
  /** 	Costa Rican colon */
  | 'CUP'
  /** 	Cuban peso */
  | 'CVE'
  /** 	Cape Verdean escudo */
  | 'CZK'
  /** 	Czech koruna */
  | 'DJF'
  /** 	Djiboutian franc */
  | 'DKK'
  /** 	Danish krone */
  | 'DOP'
  /** 	Dominican peso */
  | 'DZD'
  /** 	Algerian dinar */
  | 'EGP'
  /** 	Egyptian pound */
  | 'ERN'
  /** 	Eritrean nakfa */
  | 'ETB'
  /** 	Ethiopian birr */
  | 'EUR'
  /** 	Euro */
  | 'FJD'
  /** 	Fiji dollar */
  | 'FKP'
  /** 	Faroese Króna */
  | 'GBP'
  /** 	Pound sterling */
  | 'GEL'
  /** 	Georgian lari */
  | 'GHS'
  /** 	Guernsey Pound */
  | 'GIP'
  /** 	Gibraltar pound */
  | 'GMD'
  /** 	Gambian dalasi */
  | 'GNF'
  /** 	Guinean franc */
  | 'GTQ'
  /** 	Guatemalan quetzal */
  | 'GYD'
  /** 	Guyanese dollar */
  | 'HKD'
  /** 	Hong Kong dollar */
  | 'HNL'
  /** 	Honduran lempira */
  | 'HTG'
  /** 	Haitian gourde */
  | 'HUF'
  /** 	Hungarian forint */
  | 'IDR'
  /** 	Indonesian rupiah */
  | 'ILS'
  /** 	Israeli new shekel */
  | 'INR'
  /** 	Isle of Man Pound */
  | 'IQD'
  /** 	Iraqi dinar */
  | 'IRR'
  /** 	Iranian rial */
  | 'ISK'
  /** 	Icelandic króna */
  | 'JMD'
  /** 	Jamaican dollar */
  | 'JOD'
  /** 	Jordanian dinar */
  | 'JPY'
  /** 	Japanese yen */
  | 'KES'
  /** 	Kenyan shilling */
  | 'KGS'
  /** 	Kyrgyzstani som */
  | 'KHR'
  /** 	Kiribati Dollar */
  | 'KMF'
  /** 	North Korean won */
  | 'KRW'
  /** 	South Korean won */
  | 'KWD'
  /** 	Kuwaiti dinar */
  | 'KYD'
  /** 	Cayman Islands dollar */
  | 'KZT'
  /** 	Kazakhstani tenge */
  | 'LAK'
  /** 	Lao kip */
  | 'LBP'
  /** 	Lebanese pound */
  | 'LKR'
  /** 	Sri Lankan rupee */
  | 'LRD'
  /** 	Liberian dollar */
  | 'LSL'
  /** 	Lesotho loti */
  | 'LYD'
  /** 	Libyan dinar */
  | 'MAD'
  /** 	Moroccan dirham */
  | 'MDL'
  /** 	Moldovan leu */
  | 'MGA'
  /** 	Malagasy ariary */
  | 'MKD'
  /** 	Macedonian denar */
  | 'MMK'
  /** 	Myanmar kyat */
  | 'MNT'
  /** 	Mongolian tögrög */
  | 'MOP'
  /** 	Macanese pataca */
  | 'MRU'
  /** 	Mauritanian ouguiya */
  | 'MUR'
  /** 	Mauritian rupee */
  | 'MVR'
  /** 	Maldivian rufiyaa */
  | 'MWK'
  /** 	Malawian kwacha */
  | 'MXN'
  /** 	Mexican Unidad de Inversion (UDI) (funds code) */
  | 'MYR'
  /** 	Malaysian ringgit */
  | 'MZN'
  /** 	Mozambican metical */
  | 'NAD'
  /** 	Namibian dollar */
  | 'NGN'
  /** 	Nigerian naira */
  | 'NIO'
  /** 	Nicaraguan córdoba */
  | 'NOK'
  /** 	Norwegian krone */
  | 'NPR'
  /** 	Nepalese rupee */
  | 'NZD'
  /** 	New Zealand dollar */
  | 'OMR'
  /** 	Omani rial */
  | 'PAB'
  /** 	Panamanian balboa */
  | 'PEN'
  /** 	Peruvian sol */
  | 'PGK'
  /** 	Papua New Guinean kina */
  | 'PHP'
  /** 	Philippine peso[11] */
  | 'PKR'
  /** 	Pakistani rupee */
  | 'PLN'
  /** 	Polish złoty */
  | 'PYG'
  /** 	Paraguayan guaraní */
  | 'QAR'
  /** 	Qatari riyal */
  | 'RON'
  /** 	Romanian leu */
  | 'RSD'
  /** 	Serbian dinar */
  | 'RUB'
  /** 	Russian ruble */
  | 'RWF'
  /** 	Rwandan franc */
  | 'SAR'
  /** 	Saudi riyal */
  | 'SBD'
  /** 	Solomon Islands dollar */
  | 'SCR'
  /** 	Seychelles rupee */
  | 'SDG'
  /** 	Sudanese pound */
  | 'SEK'
  /** 	Swedish krona */
  | 'SGD'
  /** 	Singapore dollar */
  | 'SHP'
  /** 	Saint Helena pound */
  | 'SLE'
  /** 	Sierra Leonean leone (new leone)[12][13][14] */
  | 'SOS'
  /** 	Somalian shilling */
  | 'SRD'
  /** 	Surinamese dollar */
  | 'SSP'
  /** 	South Sudanese pound */
  | 'STN'
  /** 	Salvadoran colón */
  | 'SYP'
  /** 	Syrian pound */
  | 'SZL'
  /** 	Swazi lilangeni */
  | 'THB'
  /** 	Thai baht */
  | 'TJS'
  /** 	Tajikistani somoni */
  | 'TMT'
  /** 	Turkmenistan manat */
  | 'TND'
  /** 	Tunisian dinar */
  | 'TOP'
  /** 	Tongan paʻanga */
  | 'TRY'
  /** 	Turkish lira */
  | 'TTD'
  /** 	Tuvaluan Dollar */
  | 'TWD'
  /** 	New Taiwan dollar */
  | 'TZS'
  /** 	Tanzanian shilling */
  | 'UAH'
  /** 	Ukrainian hryvnia */
  | 'UGX'
  /** 	Ugandan shilling */
  | 'USD'
  /** 	Uruguay Peso en Unidades Indexadas (URUIURUI) (funds code) */
  | 'UYU'
  /** 	Unidad previsional[16] */
  | 'UZS'
  /** 	Venezuelan digital bolívar[17] */
  | 'VES'
  /** 	Venezuelan sovereign bolívar[11] */
  | 'VND'
  /** 	Vietnamese đồng */
  | 'VUV'
  /** 	Vanuatu vatu */
  | 'WST'
  /** 	Arab Accounting Dinar[18] */
  | 'XAF'
  /** 	European Unit of Account 17 (E.U.A.-17) (bond market unit) */
  | 'XCD'
  /** 	Special drawing rights */
  | 'XOF'
  /** 	Palladium (one troy ounce) */
  | 'XPF'
  /** 	No currency */
  | 'YER'
  /** 	Yemeni rial */
  | 'ZAR'
  /** 	South African rand */
  | 'ZMW';

/** The base request type for the **declineOffer** method. This type defines the input information needed for declining an active offer. This includes the item ID and offer ID associated with the offer being declined, as well as an optional message explain why the offer was not accepted. */
export type DeclineOfferInput = {
  /** The unique identifier of the purchasable item for which the offer is being declined. */
  itemId: string | number;
  /**
   * An optional message explaining the reason the offer was declined. This message will be visible to the seller and can be used to explain why the offer was not accepted.
   * **Maximum length**: 250 characters
   */
  message?: string | null | undefined;
  /** The unique identifier of the offer being declined. The offer must have the 'PENDING' status and the user must be authorized to decline it. */
  offerId: string | number;
};

/** The base request type for the **makeOffer** mutation. This type is used to define the input information needed to create a buyer-initiated offer for an item. This includes the item ID of the item the buyer wishes to make an offer for, as well as the price and quantity of the item. An optional message can also be attached to the offer to help explain or justify it. */
export type MakeOfferInput = {
  /** The unique identifier of the purchasable item in a single-SKU or multiple-SKU listing for which the offer is being made. This item must support offer negotiations and be available for purchase. */
  itemId: string | number;
  /**
   * An optional message that can be used to explain or justify the offer. This message will be visible to the seller and can help provide context for the proposed price or terms.
   * **Maximum length**: 250 characters
   */
  message?: string | null | undefined;
  /**
   * The price being offered for the item. This value must be greater than zero and in the item's listing currency.
   * **Note**: If the **quantity** of the item is greater than '1', this value represents the price of one unit, not the entire order.
   */
  proposedPrice: AmountInput;
  /**
   * The number of items being requested in this offer. This value can not exceed the available quantity of the listing.
   * **Default**: 1
   */
  quantity?: number | null | undefined;
};

/** This enumerated type defines the negotiation creator role filter for querying negotiation history. This type is used to filter negotiations based on the role of the participant who initiated them. */
export type NegotiationCreatorRoleFilter =
  /** This enumeration value indicates the negotiation creator role filter includes all supported negotiations regardless of who initiated them. This enum can be used to return all available negotiations. */
  | 'ALL'
  /** This enum value indicates the negotiation creator role filter includes only buyer-initiated negotiations (Best Offers). This enum can be used to return negotiations where a buyer made the first offer to a seller. */
  | 'BUYER'
  /**
   * This enum value indicates the negotiation creator role filter includes only seller-initiated negotiations. This enum can be used to return negotiations where a seller made the first offer to a buyer.
   * **Note**: This negotiation type is not currently supported.
   */
  | 'SELLER';

/**
 * This type defines the filters for retrieving negotiation history.
 * **Defaults when omitted:**
 *   - Time window: last **90 days** by most-recent activity
 *   - Recent negotiation status: **ACTIONABLE**
 *   - Initiator: **BUYER**
 */
export type NegotiationHistoryFilters = {
  /** This field can be used to return negotiations whose most-recent activity is **on/after** this timestamp. If both `activeAfter` and `activeBefore` are omitted, negotiation history from the last 90 days is returned by default. */
  activeAfter?: string | null | undefined;
  /** This field can be used to return negotiations whose most-recent activity is **on/before** this timestamp. If both `activeAfter` and `activeBefore` are omitted, negotiation history from the last 90 days is returned by default. */
  activeBefore?: string | null | undefined;
  /**
   * This field can be used to filter negotiations by who initiated them. This field can be used to control which negotiations are returned based on the role of the participant who started the negotiation:
   * - **`BUYER`**: Only buyer-initiated negotiations (Best Offers)
   * - **`SELLER`**: Only seller-initiated negotiations (**not currently supported**)
   * - **`ALL`**: All supported negotiations regardless of who initiated them
   * **Default**: `BUYER`
   */
  negotiationCreatorRole?: NegotiationCreatorRoleFilter | null | undefined;
  /**
   * This field can be used to set the pagination parameters for retrieving offer history.
   * **Min value**: 1
   * **Max value**: 200
   * **Default**: 100
   */
  pagination?: PageInfoInput | null | undefined;
  /**
   * This field can be used to filter negotiations by their current status.
   * **Default**: 'ACTIONABLE'
   */
  statusFilter?: NegotiationStatusFilter | null | undefined;
};

/** This enumerated type defines the role of a participant in a negotiation. Each role can initiate offers and respond to offers from the other party. */
export type NegotiationParticipantRole =
  /** This enum value indicates that an interested buyer submitted the offer or counteroffer. */
  | 'BUYER'
  /** This enum value indicates that the seller of the item submitted the offer or counteroffer. */
  | 'SELLER';

/** This enumerated type specifies logical groupings of offer statuses used for filtering negotiation queries. Each value represents a broad lifecycle category, allowing developers to filter negotiation threads based on their current state. */
export type NegotiationStatusFilter =
  /** This enum value indicates that only negotiations whose latest offer was accepted will be returned. This enum includes offer statuses: 'ACCEPTED', 'AUTO_ACCEPTED' */
  | 'ACCEPTED'
  /**
   * This enum value indicates that only negotiations that require your action will be returned. Use this to fetch negotiations where **you** must respond:
   * - **Sellers**: Any buyer offers (initial or counter-offers) awaiting your decision.
   * - **Buyers**: Seller counter-offers awaiting accept/decline/counter.
   * This enum includes negotiations whose latest offer status is `PENDING` and awaiting your response. For sellers this includes buyer offers and counteroffers. For buyers, this includes seller counteroffers.
   */
  | 'ACTIONABLE'
  /** This enum value indicates that all negotiations, regardless of status, will be returned. */
  | 'ALL'
  /** This enum value indicates that only negotiations in any terminal state will be returned. This enum includes offer statuses: 'ACCEPTED', 'AUTO_ACCEPTED', 'DECLINED', 'AUTO_DECLINED', 'EXPIRED', 'RETRACTED', 'ADMIN_ENDED' */
  | 'COMPLETED'
  /** This enum value indicates that only negotiations whose latest offer was declined will be returned. This enum includes offer statuses: 'DECLINED', 'AUTO_DECLINED' */
  | 'DECLINED'
  /** This enum value indicates that only negotiations whose latest offer expired will be returned. This enum includes offer status: 'EXPIRED' */
  | 'EXPIRED'
  /** This enum value indicates that only negotiations waiting on the other party will be returned. This enum includes negotiations whose latest offer status is `PENDING` and awaiting the other party’s action. For sellers, this includes seller counteroffers. For buyers, this includes buyer offers and buyer counteroffers. */
  | 'PENDING';

/** This enumerated value specifies the possible statuses that an offer can have. */
export type OfferStatus =
  /** This enum value indicates that the offer has been manually accepted by the recipient. */
  | 'ACCEPTED'
  /** This enum value indicates that the offer was forcibly ended through administrative intervention. */
  | 'ADMIN_ENDED'
  /** This enum value indicates that the offer met predefined conditions and was accepted automatically. */
  | 'AUTO_ACCEPTED'
  /** This enum value indicates that the offer was declined automatically due to business rules or constraints. */
  | 'AUTO_DECLINED'
  /** This enum value indicates that the offer was canceled. This may occur when a subsequent offer supersedes the current one. */
  | 'CANCELED'
  /** This enum value indicates that the recipient has responded with a counteroffer. */
  | 'COUNTERED'
  /** This enum value indicates that the offer has been manually declined by the recipient. */
  | 'DECLINED'
  /** This enum value indicates that the offer expired without receiving a response within the allowed time frame. */
  | 'EXPIRED'
  /** Seller accepted the buyer's offer. Buyer must complete payment now. */
  | 'PAYMENT_PENDING'
  /** This enum value indicates that the offer is awaiting a response from the recipient. */
  | 'PENDING'
  /** This enum value indicates that the offer was withdrawn by its creator before a response was received. */
  | 'RETRACTED'
  /** This enum value indicates that the seller accepted the offer and is awaiting buyer payment to finalize the purchase. */
  | 'SELLER_ACCEPTED';

/** This input type is used to provide pagination parameters. These parameters control the number of results returned and navigate through paginated data. */
export type PageInfoInput = {
  /** The maximum number of items to return per page. Used to limit the size of result sets. */
  maxPageSize: number;
  /** The cursor string for pagination, used to fetch the next or previous page of results. */
  pageCursor?: string | null | undefined;
};

/** The base request type for the **sellerNegotiationHistory** query. This type is used to define the filters for the response payload. */
export type SellerNegotiationHistoryInput = {
  /**
   * This container can be used to specify the filters used for retrieving a seller's negotiation history. If this container is omitted, the following default filters will be used:
   * - Time window: last **90 days** by most-recent activity
   * - Recent negotiation status: **ACTIONABLE**
   * - Initiator: **BUYER**
   */
  filters?: NegotiationHistoryFilters | null | undefined;
};

export type AcceptOfferMutationVariables = Exact<{
  input: AcceptOfferInput;
}>;


export type AcceptOfferMutation = { acceptOffer:
    | { __typename: 'AcceptOfferSent', offer: { offerId: string, status: OfferStatus, offerCreatorRole: NegotiationParticipantRole, quantity: number, updatedAt: string, createdAt: string, expiresAt: string | null, message: string | null, offerCreatorUser: { userId: string, username: string | null, newUser: boolean | null, userCreatedAt: string | null, shippingZone: { countryCode: CountryAlpha2Code | null, postalCode: string | null, stateOrProvince: string | null } | null, individualIdentityProfile: { email: string | null, firstName: string | null, lastName: string | null, middleName: string | null, primaryPhone: { countryCode: CountryAlpha2Code | null, dialCode: string | null, phoneNumberType: string | null, phoneNumber: string | null } | null, profileAddress: { addressLine1: string | null, addressLine2: string | null, city: string | null, countryCode: CountryAlpha2Code | null, postalCode: string | null, stateOrProvince: string | null } | null } | null }, offerPrice: { converted: { currency: CurrencyAlpha3Code | null, value: unknown } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null } }, purchaseReference: { __typename: 'ItemCommitment', itemCommitmentId: string } | null }
    | { __typename: 'OfferBusinessRulesViolated', errorCode: string, errorMessage: string, violations: Array<
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
      > }
    | { __typename: 'ReferenceArgumentsNotFound', argumentNames: Array<string>, errorCode: string, errorMessage: string }
   };

export type BuyerNegotiationHistoryQueryVariables = Exact<{
  input: BuyerNegotiationHistoryInput;
}>;


export type BuyerNegotiationHistoryQuery = { buyerNegotiationHistory: { __typename: 'BuyerNegotiationHistorySuccess', itemNegotiations: Array<{ item: { itemId: string }, negotiations: Array<{ negotiationId: string, offers: Array<{ offerId: string, status: OfferStatus, offerCreatorRole: NegotiationParticipantRole, quantity: number, createdAt: string, updatedAt: string, expiresAt: string | null, message: string | null, offerPrice: { original: { value: unknown, currency: CurrencyAlpha3Code | null } | null, converted: { value: unknown, currency: CurrencyAlpha3Code | null } | null } }>, latestOffer: { offerId: string, status: OfferStatus, offerCreatorRole: NegotiationParticipantRole, quantity: number, createdAt: string, updatedAt: string, expiresAt: string | null, offerPrice: { original: { value: unknown, currency: CurrencyAlpha3Code | null } | null, converted: { value: unknown, currency: CurrencyAlpha3Code | null } | null } }, offerCapabilities: Array<{ negotiable: boolean }>, target: { __typename: 'Item', itemId: string } }> }>, pagination: { nextCursor: string | null, previousCursor: string | null } } };

export type CounterOfferMutationVariables = Exact<{
  input: CounterOfferInput;
}>;


export type CounterOfferMutation = { counterOffer:
    | { __typename: 'CounterOfferSent', offer: { offerId: string, offerCreatorRole: NegotiationParticipantRole, status: OfferStatus, quantity: number, createdAt: string, updatedAt: string, expiresAt: string | null, message: string | null, offerPrice: { original: { value: unknown, currency: CurrencyAlpha3Code | null } | null, converted: { value: unknown, currency: CurrencyAlpha3Code | null } | null } } }
    | { __typename: 'OfferBusinessRulesViolated', errorCode: string, errorMessage: string, violations: Array<
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
      > }
    | { __typename: 'ReferenceArgumentsNotFound', errorCode: string, errorMessage: string, argumentNames: Array<string> }
   };

export type DeclineOfferMutationVariables = Exact<{
  input: DeclineOfferInput;
}>;


export type DeclineOfferMutation = { declineOffer:
    | { __typename: 'DeclineOfferSent', offer: { offerId: string, createdAt: string, expiresAt: string | null, message: string | null, quantity: number, status: OfferStatus, updatedAt: string, offerCreatorRole: NegotiationParticipantRole, offerPrice: { converted: { currency: CurrencyAlpha3Code | null, value: unknown } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null }, offerCreatorUser: { userId: string } } }
    | { __typename: 'OfferBusinessRulesViolated', errorCode: string, errorMessage: string, violations: Array<
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
      > }
    | { __typename: 'ReferenceArgumentsNotFound', errorCode: string, argumentNames: Array<string>, errorMessage: string }
   };

export type MakeOfferMutationVariables = Exact<{
  input: MakeOfferInput;
}>;


export type MakeOfferMutation = { makeOffer:
    | { __typename: 'MakeOfferSent', offer: { offerId: string, offerCreatorRole: NegotiationParticipantRole, status: OfferStatus, quantity: number, createdAt: string, updatedAt: string, expiresAt: string | null, message: string | null, offerPrice: { original: { value: unknown, currency: CurrencyAlpha3Code | null } | null, converted: { value: unknown, currency: CurrencyAlpha3Code | null } | null }, offerCreatorUser: { userId: string } } }
    | { __typename: 'OfferBusinessRulesViolated', errorCode: string, errorMessage: string, violations: Array<
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
        | { ruleDescription: string }
      > }
    | { __typename: 'ReferenceArgumentsNotFound', errorCode: string, errorMessage: string, argumentNames: Array<string> }
   };

export type SellerNegotiationHistoryQueryVariables = Exact<{
  input: SellerNegotiationHistoryInput;
}>;


export type SellerNegotiationHistoryQuery = { sellerNegotiationHistory: { __typename: 'SellerNegotiationHistorySuccess', itemNegotiations: Array<{ item: { itemId: string, sku: string | null, userNotes: Array<{ note: string, orderLineItemId: string | null }> }, negotiations: Array<{ negotiationId: string, offers: Array<{ offerId: string, status: OfferStatus, offerCreatorRole: NegotiationParticipantRole, message: string | null }>, latestOffer: { offerId: string, status: OfferStatus, offerCreatorRole: NegotiationParticipantRole, quantity: number, updatedAt: string, expiresAt: string | null, createdAt: string, message: string | null, offerPrice: { converted: { currency: CurrencyAlpha3Code | null, value: unknown } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null } } }> }>, pagination: { nextCursor: string | null, previousCursor: string | null } } };


export const AcceptOfferDocument = gql`
    mutation AcceptOffer($input: AcceptOfferInput!) {
  acceptOffer(input: $input) {
    __typename
    ... on AcceptOfferSent {
      offer {
        offerId
        status
        offerCreatorRole
        offerCreatorUser {
          userId
          username
          shippingZone {
            countryCode
            postalCode
            stateOrProvince
          }
          newUser
          individualIdentityProfile {
            email
            firstName
            lastName
            middleName
            primaryPhone {
              countryCode
              dialCode
              phoneNumberType
              phoneNumber
            }
            profileAddress {
              addressLine1
              addressLine2
              city
              countryCode
              postalCode
              stateOrProvince
            }
          }
          userCreatedAt
        }
        quantity
        updatedAt
        createdAt
        expiresAt
        message
        offerPrice {
          converted {
            currency
            value
          }
          original {
            currency
            value
          }
        }
      }
      purchaseReference {
        __typename
        ... on ItemCommitment {
          itemCommitmentId
        }
      }
    }
    ... on OfferBusinessRulesViolated {
      errorCode
      errorMessage
      violations {
        ruleDescription
      }
    }
    ... on ReferenceArgumentsNotFound {
      argumentNames
      errorCode
      errorMessage
    }
  }
}
    `;
export const BuyerNegotiationHistoryDocument = gql`
    query BuyerNegotiationHistory($input: BuyerNegotiationHistoryInput!) {
  buyerNegotiationHistory(input: $input) {
    __typename
    ... on BuyerNegotiationHistorySuccess {
      itemNegotiations {
        item {
          itemId
        }
        negotiations {
          negotiationId
          offers {
            offerId
            status
            offerCreatorRole
            offerPrice {
              original {
                value
                currency
              }
              converted {
                value
                currency
              }
            }
            quantity
            createdAt
            updatedAt
            expiresAt
            message
          }
          latestOffer {
            offerId
            status
            offerCreatorRole
            quantity
            offerPrice {
              original {
                value
                currency
              }
              converted {
                value
                currency
              }
            }
            createdAt
            updatedAt
            expiresAt
          }
          offerCapabilities {
            negotiable
          }
          target {
            __typename
            ... on Item {
              itemId
            }
          }
        }
      }
      pagination {
        nextCursor
        previousCursor
      }
    }
  }
}
    `;
export const CounterOfferDocument = gql`
    mutation CounterOffer($input: CounterOfferInput!) {
  counterOffer(input: $input) {
    __typename
    ... on CounterOfferSent {
      offer {
        offerId
        offerCreatorRole
        status
        offerPrice {
          original {
            value
            currency
          }
          converted {
            value
            currency
          }
        }
        quantity
        createdAt
        updatedAt
        expiresAt
        message
      }
    }
    ... on OfferBusinessRulesViolated {
      errorCode
      errorMessage
      violations {
        ruleDescription
      }
    }
    ... on ReferenceArgumentsNotFound {
      errorCode
      errorMessage
      argumentNames
    }
  }
}
    `;
export const DeclineOfferDocument = gql`
    mutation DeclineOffer($input: DeclineOfferInput!) {
  declineOffer(input: $input) {
    __typename
    ... on DeclineOfferSent {
      offer {
        offerId
        createdAt
        expiresAt
        message
        offerPrice {
          converted {
            currency
            value
          }
          original {
            currency
            value
          }
        }
        quantity
        status
        updatedAt
        offerCreatorRole
        offerCreatorUser {
          userId
        }
      }
    }
    ... on OfferBusinessRulesViolated {
      errorCode
      errorMessage
      violations {
        ruleDescription
      }
    }
    ... on ReferenceArgumentsNotFound {
      errorCode
      argumentNames
      errorMessage
    }
  }
}
    `;
export const MakeOfferDocument = gql`
    mutation MakeOffer($input: MakeOfferInput!) {
  makeOffer(input: $input) {
    __typename
    ... on MakeOfferSent {
      offer {
        offerId
        offerCreatorRole
        status
        offerPrice {
          original {
            value
            currency
          }
          converted {
            value
            currency
          }
        }
        quantity
        createdAt
        updatedAt
        expiresAt
        message
        offerCreatorUser {
          userId
        }
      }
    }
    ... on OfferBusinessRulesViolated {
      errorCode
      errorMessage
      violations {
        ruleDescription
      }
    }
    ... on ReferenceArgumentsNotFound {
      errorCode
      errorMessage
      argumentNames
    }
  }
}
    `;
export const SellerNegotiationHistoryDocument = gql`
    query SellerNegotiationHistory($input: SellerNegotiationHistoryInput!) {
  sellerNegotiationHistory(input: $input) {
    __typename
    ... on SellerNegotiationHistorySuccess {
      itemNegotiations {
        item {
          itemId
          sku
          userNotes {
            note
            orderLineItemId
          }
        }
        negotiations {
          negotiationId
          offers {
            offerId
            status
            offerCreatorRole
            message
          }
          latestOffer {
            offerId
            status
            offerCreatorRole
            quantity
            updatedAt
            expiresAt
            createdAt
            message
            offerPrice {
              converted {
                currency
                value
              }
              original {
                currency
                value
              }
            }
          }
        }
      }
      pagination {
        nextCursor
        previousCursor
      }
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    AcceptOffer(variables: AcceptOfferMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AcceptOfferMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<AcceptOfferMutation>({ document: AcceptOfferDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AcceptOffer', 'mutation', variables);
    },
    BuyerNegotiationHistory(variables: BuyerNegotiationHistoryQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<BuyerNegotiationHistoryQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<BuyerNegotiationHistoryQuery>({ document: BuyerNegotiationHistoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'BuyerNegotiationHistory', 'query', variables);
    },
    CounterOffer(variables: CounterOfferMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CounterOfferMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CounterOfferMutation>({ document: CounterOfferDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CounterOffer', 'mutation', variables);
    },
    DeclineOffer(variables: DeclineOfferMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeclineOfferMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeclineOfferMutation>({ document: DeclineOfferDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeclineOffer', 'mutation', variables);
    },
    MakeOffer(variables: MakeOfferMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<MakeOfferMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<MakeOfferMutation>({ document: MakeOfferDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'MakeOffer', 'mutation', variables);
    },
    SellerNegotiationHistory(variables: SellerNegotiationHistoryQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SellerNegotiationHistoryQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SellerNegotiationHistoryQuery>({ document: SellerNegotiationHistoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SellerNegotiationHistory', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;