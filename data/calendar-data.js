// SFC Garage track calendar data. Edit dates here; the calendar and home page read this file.
// Event line format: start|end|series|track|type|format|note|region  (dates YYYY-MM-DD; no pipes or backticks in fields)
// Multi-tags: series and type may list several joined with + (main one first), e.g. SCCA Majors+SCCA Regional, Sprint+HST.
// region: one value for all series, or one per series separated by ; in series order (e.g. Southern;Texas). Crossovers inside a value use / (e.g. Texas/Southeast).
window.SFC=(function(){
const UPDATED="Dec 27, 2026";
const FAM=[["IMSA",["WeatherTech","Pilot Challenge","VP Racing Challenge","Carrera Cup NA","Super Trofeo NA","Mustang Challenge","MX-5 Cup","McLaren Trophy"]],
 ["SRO America",["GT World Challenge","GR Cup"]],
 ["Open wheel",["F1","IndyCar","Indy NXT","USF Pro","NA Formula"]],
 ["Other pro",["Trans Am","Trans Am West","Ferrari Challenge","Porsche Sprint Challenge","Radical Cup"]],
 ["Endurance",["Champcar","Lucky Dog","WRL","Lemons","AER","ZRS"]],
 ["Sprint & club",["SCCA Hoosier","SCCA Majors","SCCA Runoffs","SCCA Regional","NASA","Gridlife","COMMA","INEX Legends","FARA","Rush","BMW CCA"]],
 ["Vintage",["SVRA","HSR","VRG","VDCA","SOVREN","VARA"]],
 ["HPDE & coaching",["Chin","Hooked On Driving","MassTuning","David Murry","MAX","Track Night"]]];
const FULL={"WeatherTech":"WeatherTech SportsCar Championship","Pilot Challenge":"Michelin Pilot Challenge","VP Racing Challenge":"VP Racing SportsCar Challenge","Carrera Cup NA":"Porsche Carrera Cup North America","Super Trofeo NA":"Lamborghini Super Trofeo North America","Mustang Challenge":"Mustang Challenge North America","MX-5 Cup":"Mazda MX-5 Cup","McLaren Trophy":"McLaren Trophy America","GT World Challenge":"GT World Challenge America","GR Cup":"Toyota GR Cup","Ferrari Challenge":"Ferrari Challenge North America","Porsche Sprint Challenge":"Porsche Sprint Challenge North America","SCCA Hoosier":"SCCA Hoosier Super Tour","SCCA Majors":"SCCA U.S. Majors Tour","Lemons":"24 Hours of Lemons","WRL":"World Racing League","SCCA Regional":"SCCA Regional road racing","SCCA Runoffs":"SCCA National Championship Runoffs","IndyCar":"NTT IndyCar Series","Indy NXT":"Indy NXT by Firestone","USF Pro":"USF Pro Championships (USF Pro 2000, USF2000, USF Juniors)","F1":"Formula 1 (US rounds)","NA Formula":"NA Formula ladder (NAJr, NA4, NA3) at Racing America weekends","Trans Am":"Trans Am Series National Championship (TA/GT, TA2)","Trans Am West":"Trans Am Western Championship","Radical Cup":"Radical Cup North America","SVRA":"Sportscar Vintage Racing Association","HSR":"Historic Sportscar Racing","VRG":"Vintage Racer Group","VDCA":"Vintage Drivers Club of America","SOVREN":"Society of Vintage Racing Enthusiasts (Pacific NW)","VARA":"Vintage Auto Racing Association (SoCal)","Hooked On Driving":"Hooked On Driving HPDE","MassTuning":"MassTuning TrackFest (Northeast)","NASA":"National Auto Sport Association","COMMA":"COMMA club racing at Hallett (run what you brung)","INEX Legends":"INEX road course racing for Legend Cars and Bandoleros","David Murry":"David Murry Track Days (experienced drivers)","Track Night":"SCCA Track Night in America","FARA":"FARA USA (Formula and Automobile Racing Association), Florida and Southeast","Rush":"Rush SR spec sports racer series (Rush Auto Works): National, West Coast and FARA East Coast","BMW CCA":"Tire Rack BMW CCA Club Racing (BMW Car Club of America), with schools and time trials"};
const WAITING=[["BMW CCA","2027 schedule is preliminary; the CMP weekend (Sep 10-12) is not confirmed yet"],["NASA","Rocky Mountain 2027 calendar not posted yet; Utah event details (HPDE sessions) not posted yet; Mid-South (Barber and fall Nashville dates), Gulf South and Nevada partial; most Northeast dates still preliminary"],["SCCA Regional","Still waiting on 2027 regionals from St. Louis, Kansas City, Atlanta, Glen, Finger Lakes, Chicago, Western Michigan, Northern NJ and most of Cal Club and San Francisco"],["Track Night","2027 SCCA Track Night schedule only partly posted (Las Vegas, NJMP so far)"],["Xtreme Speed","2027 track day schedule not posted yet"],["AER","2027 calendar not posted yet"],["ZRS","August round (Aug 27-29) venue unclear: Road America or CTMP; ninth round TBA"],["Hooked On Driving","Northeast region 2027 schedule not posted yet"],["MassTuning","Monticello, Club Motorsports, Canaan, Pineview Run and New York Safety Track days not on the map yet"],["MAX","Only the open test days before WRL rounds posted so far"],["MX-5 Cup","March 5-7 round venue TBA"],["McLaren Trophy","Miami (F1) date TBA"],["INEX Legends","Other 2027 road course rounds (e.g. Northeast NHMS/Thompson series) not posted yet"]];
const TRACKS={"AMP":[34.4331,-84.1765,"GA"],"Arlington":[32.7473,-97.0945,"TX"],"Attesa":[32.8123,-111.8277,"AZ"],"Autobahn":[41.4552,-88.1194,"IL"],"Barber":[33.5329,-86.6202,"AL"],"Blackhawk Farms":[42.4879,-89.1167,"IL"],"Brainerd":[46.4178,-94.2849,"MN"],"Burt Brothers":[40.5849,-112.3734,"UT"],"Buttonwillow":[35.4895,-119.5446,"CA"],"Charlotte ROVAL":[35.3525,-80.683,"NC"],"Chuckwalla":[33.7542,-115.32,"CA"],"CMP":[34.4882,-80.5961,"SC"],"Connellsville":[39.959,-79.6573,"PA"],"COTA":[30.1331,-97.6403,"TX"],"CTMP":[44.055,-78.6795,"ON"],"Daytona":[29.1921,-81.0678,"FL"],"Detroit":[42.3309,-83.0359,"MI"],"Dominion":[38.1388,-77.5046,"VA"],"ECR":[33.364,-97.4259,"TX"],"G2 Motorsports Park":[33.3604,-96.45,"TX"],"Firebird":[33.2706,-111.97,"AZ"],"Gingerman":[42.4063,-86.1417,"MI"],"Grattan":[43.093,-85.388,"MI"],"Hallett":[36.2179,-96.5896,"OK"],"Harris Hill":[29.9205,-97.8746,"TX"],"Hedge Hollow":[38.396,-94.1719,"MO"],"High Plains":[39.736,-103.8929,"CO"],"Homestead":[25.4535,-80.4093,"FL"],"Inde":[32.2276,-110.0088,"AZ"],"Indy":[39.7904,-86.2337,"IN"],"IRP":[39.8128,-86.3412,"IN"],"Kansas":[39.1157,-94.8311,"KS"],"La Junta":[38.043,-103.5217,"CO"],"Laguna Seca":[36.5879,-121.7549,"CA"],"Las Vegas Strip":[36.1147,-115.1728,"NV"],"Lime Rock":[41.9291,-73.3893,"CT"],"Long Beach":[33.7631,-118.1862,"CA"],"LVMS":[36.2719,-115.0103,"NV"],"Miami":[25.9581,-80.2389,"FL"],"Mid-Ohio":[40.6892,-82.6361,"OH"],"Milwaukee Mile":[43.0197,-88.0131,"WI"],"MSR Cresson":[32.524,-97.6166,"TX"],"MSR Houston":[29.2779,-95.4235,"TX"],"NCM":[37.0006,-86.3684,"KY"],"Nelson Ledges":[41.31,-81.0149,"OH"],"NHMS":[43.3627,-71.4606,"NH"],"NJMP":[39.359,-75.0615,"NJ"],"NOLA":[29.8871,-90.1968,"LA"],"Ozarks":[38.268,-92.893,"MO"],"NCCAR":[36.4787,-77.5791,"NC"],"Nashville Superspeedway":[36.0457,-86.4126,"TN"],"Oregon Raceway Park":[45.36,-120.748,"OR"],"Spring Mountain":[36.1737,-115.91,"NV"],"Pacific Raceway":[47.3234,-122.1522,"WA"],"Palmer":[42.2361,-72.244,"MA"],"Phoenix":[33.3747,-112.3115,"AZ"],"Pocono":[41.0611,-75.5084,"PA"],"Portland":[45.5968,-122.6867,"OR"],"Pueblo":[38.3021,-104.6766,"CO"],"Radford":[33.268,-111.979,"AZ"],"Ridge":[47.2539,-123.1957,"WA"],"Road America":[43.8056,-87.9917,"WI"],"Road Atlanta":[34.1523,-83.8148,"GA"],"Roebling Road":[32.1684,-81.322,"GA"],"Sebring":[27.4501,-81.3534,"FL"],"Sonoma":[38.161,-122.4547,"CA"],"Spokane":[47.665,-117.57,"WA"],"St. Petersburg":[27.7676,-82.6286,"FL"],"Summit Point":[39.242,-77.9733,"WV"],"Thermal":[33.6057,-116.1533,"CA"],"Thompson":[41.9808,-71.8269,"CT"],"Thunderhill":[39.5385,-122.3319,"CA"],"VIR":[36.568,-79.2092,"VA"],"Waterford Hills":[42.7053,-83.4012,"MI"],"Watkins Glen":[42.3412,-76.9285,"NY"],"Willow Springs":[34.8717,-118.264,"CA"],"World Wide Tech":[38.6508,-90.1353,"IL"]};
const DATA=`
# start|end|series|track|type|format|note|region
2026-11-28|2026-11-29|Chin|Road Atlanta|HST|||
2026-12-03|2026-12-03|MAX|COTA|HST|||
2026-12-04|2026-12-06|WRL|COTA|Enduro|||
2026-12-05|2026-12-06|Champcar|VIR|Enduro|8+7 hrs|National Championship|
2026-12-05|2026-12-06|Lemons|Sonoma|Enduro|||
2026-12-05|2026-12-06|NASA|Road Atlanta|Sprint|||Southeast
2026-12-05|2026-12-06|NASA|Attesa|Sprint|||Arizona
2026-12-11|2026-12-11|Chin|Sebring|HST||Open track, skilled drivers|
2026-12-11|2026-12-13|INEX Legends|LVMS|Sprint||Silver State Road Course Series Rds 4-7 (Legends, Bandoleros)|
2026-12-11|2026-12-13|VDCA|Roebling Road|Sprint||Season finale|
2026-12-12|2026-12-13|Chin|Sebring|HST||Chin season finale|
2026-12-12|2026-12-13|Hooked On Driving|Thunderhill|HST||Season closer|
2026-12-12|2026-12-13|Lemons|Road Atlanta|Enduro||Kim Harmon Scrotium 500|
2026-12-12|2026-12-13|Lucky Dog|Barber|Enduro|6.5+7.5 hrs|Dawgs on the Hunt|
2026-12-12|2026-12-13|SCCA Regional|MSR Houston|Sprint||Chili Pepper Double Regional|Houston
2026-12-14|2026-12-15|David Murry|Daytona|HST||Limited attendance, $7,999|
2026-12-18|2026-12-20|INEX Legends|LVMS|Sprint||Silver State Road Course Series Rds 8-10, National Qualifier|
2026-12-18|2026-12-20|FARA|Homestead|Sprint||Hankook 300 / Race of Champions, 2026 finale: Prototype/GT sprints and enduro, Pro Spec Miata, Formula FARA|
2026-12-18|2026-12-20|Rush|Homestead|Sprint||FARA East Coast Rd 1 (also FARA Winter Series Rd 1)|
2026-12-29|2026-12-31|Champcar|COTA|Enduro|8+8 hrs|Lone Star Double Down|
2027-01-02|2027-01-03|Chin|Sebring|HST|||
2027-01-08|2027-01-10|SCCA Hoosier|Sebring|Sprint|||Southeast
2027-01-14|2027-01-17|SCCA Majors+SCCA Regional|Homestead|Sprint||Test day, Majors and Double SARRC (pending approval)|Southeast;Florida
2027-01-15|2027-01-17|NASA|Sebring|Sprint+Enduro+HST||Winterfest, Friday 5-hour enduro; crossover|Florida/Southeast
2027-01-16|2027-01-17|SCCA Regional|Buttonwillow|Sprint+HST||January Regional, plus track day|Cal Club
2027-01-22|2027-01-24|INEX Legends|Charlotte ROVAL|Sprint||Carolina ROVAL Series Rds 1-3, National Qualifier Sun|
2027-01-22|2027-01-24|MX-5 Cup|Daytona|Pro||Roar weekend|
2027-01-22|2027-01-24|Mustang Challenge|Daytona|Pro||Roar weekend|
2027-01-22|2027-01-24|WeatherTech|Daytona|Pro||Roar Before the 24 (test)|
2027-01-22|2027-01-24|SCCA Majors+SCCA Regional|MSR Cresson|Sprint||Polar Prix Majors with test day; SWRRC regional points|Southern;Texas
2027-01-23|2027-01-24|Lucky Dog|Laguna Seca|Enduro||Hair of the Dawg (lottery entry)|
2027-01-23|2027-01-24|Chin|Homestead|HST|||
2027-01-27|2027-01-29|Carrera Cup NA|Daytona|Pro||Series debut at Daytona|
2027-01-27|2027-01-29|Pilot Challenge|Daytona|Pro|4 hrs||
2027-01-28|2027-01-31|HSR|Daytona|Sprint||HSR IMSA Classic at the Rolex 24|
2027-01-28|2027-01-31|WeatherTech|Daytona|Pro|24 hrs|Rolex 24 at Daytona|
2027-01-29|2027-01-31|INEX Legends|Charlotte ROVAL|Sprint||Carolina ROVAL Series Rds 4-6|
2027-01-29|2027-01-31|NASA|Attesa|Sprint+Enduro||Southwest Speed Festival, race, TT and TA only (no HPDE)|Arizona
2027-01-29|2027-01-31|Chin|Sebring|HST||Fri open track for skilled drivers|
2027-01-30|2027-01-31|Lemons|Barber|Enduro|||
2027-01-30|2027-01-31|NASA|MSR Houston|Sprint+HST|||Texas
2027-02-02|2027-02-03|David Murry|Sebring|HST||Standard $1,599 or Standard+Unrestricted $2,999|
2027-02-05|2027-02-06|Champcar|Road Atlanta|Enduro|14 hrs|Road Atlanta 14-Hour|
2027-02-05|2027-02-07|VDCA|Roebling Road|Sprint||Racing into Spring|
2027-02-05|2027-02-07|WRL|ECR|Enduro||Season opener|
2027-02-05|2027-02-07|ZRS|Homestead|Enduro||Season opener|
2027-02-10|2027-02-14|HSR|Sebring|Sprint||Classic 12 Hour and Sebring Historics|
2027-02-12|2027-02-13|Lucky Dog|Sonoma|Enduro|||
2027-02-12|2027-02-14|NASA|CMP|Sprint+HST||Cupids Cup, comp school|Southeast
2027-02-12|2027-02-14|NASA|NOLA|Sprint+HST||With Friday open track|Gulf South
2027-02-13|2027-02-14|SCCA Majors|Attesa|Sprint+HST||Arizona Snowbird Majors, plus Street Car Track Day|Western
2027-02-13|2027-02-14|Chin|Barber|HST|||
2027-02-16|2027-02-17|NASA|Inde|Sprint||Competition license school only (no HPDE or club racing)|Northwest
2027-02-18|2027-02-18|Hooked On Driving|Sonoma|HST||Season Kickoff|
2027-02-19|2027-02-21|SCCA Regional|Roebling Road|Sprint||Drivers' School and Regional|Buccaneer
2027-02-19|2027-02-21|SCCA Regional|Sebring|Sprint||Test day, Enduro, Regional|Central Florida
2027-02-20|2027-02-21|Hooked On Driving|AMP|HST|||
2027-02-20|2027-02-21|NASA|Nashville Superspeedway|Sprint+HST||Roval, CCW; comp school, open track|Mid-South
2027-02-20|2027-02-21|SCCA Hoosier|Buttonwillow|Sprint|||Western
2027-02-20|2027-02-21|Chin|Road Atlanta|HST|||
2027-02-21|2027-02-21|Track Night|LVMS|HST|||
2027-02-23|2027-02-23|David Murry|Sebring|HST||Single-day test, limited attendance, $3,499|
2027-02-25|2027-02-25|MAX|Barber|HST||Open test day before WRL|
2027-02-25|2027-02-28|Radical Cup|Sebring|Pro|||
2027-02-26|2027-02-28|INEX Legends|Charlotte ROVAL|Sprint||Carolina ROVAL Series Rds 7-9, National Qualifier Sun|
2027-02-26|2027-02-28|NASA|MSR Cresson|Sprint+HST|||Texas
2027-02-26|2027-02-28|Porsche Sprint Challenge|Sebring|Pro||Plus 100-min Endurance Challenge race|
2027-02-26|2027-02-28|VP Racing Challenge|Sebring|Pro|2 hrs||
2027-02-26|2027-02-28|WRL|Barber|Enduro|||
2027-02-26|2027-02-28|FARA|Road Atlanta|Sprint||Atlanta 200|
2027-02-26|2027-02-28|SCCA Regional|Thunderhill|Sprint||Competition Drivers' School|San Francisco
2027-02-27|2027-02-28|NASA|Chuckwalla|Sprint+HST||Season opener crossover|SoCal/Arizona
2027-02-27|2027-02-28|Rush|Road Atlanta|Sprint||FARA East Coast Rd 2 (also FARA Winter Series Rd 2), at FARA Atlanta 200|
2027-02-27|2027-02-28|Chin|VIR|HST|||
2027-02-27|2027-02-27|Hooked On Driving|Thunderhill|HST||Pistons and Ponytails, 2-Mile|
2027-02-28|2027-02-28|Hooked On Driving|Thunderhill|HST||Learning Curves corner clinic, 2-Mile|
2027-03-04|2027-03-06|SVRA|Sebring|Sprint|||
2027-03-04|2027-03-07|Trans Am|Sebring|Pro|||
2027-03-05|2027-03-07|Indy NXT|St. Petersburg|Pro|||
2027-03-05|2027-03-07|IndyCar|St. Petersburg|Pro|||
2027-03-05|2027-03-07|SCCA Hoosier|Road Atlanta|Sprint|||Southeast
2027-03-05|2027-03-07|USF Pro|St. Petersburg|Pro|||
2027-03-05|2027-03-07|ZRS|Sonoma|Enduro|||
2027-03-06|2027-03-07|Champcar|Hallett|Enduro|8+7 hrs|Oklahoma 8+7; Friday test day by HMRC|
2027-03-06|2027-03-07|Lucky Dog|CMP|Enduro||Every Dawg Has Its Day|
2027-03-06|2027-03-07|MassTuning|NJMP|HST|||
2027-03-06|2027-03-07|NASA|Homestead|Sprint+HST||Double infield club course, comp school|Florida
2027-03-06|2027-03-07|VARA|Willow Springs|Sprint||High Desert Challenge|
2027-03-10|2027-03-15|Ferrari Challenge|Thermal|Pro||Season opener|
2027-03-12|2027-03-14|COMMA|Hallett|Sprint||Rd 1 Get the Rust Off, season awards banquet Sat; plus HMRC High Speed Touring Rd 1|
2027-03-12|2027-03-14|Hooked On Driving|Ozarks|HST|||
2027-03-12|2027-03-13|IndyCar|Phoenix|Pro||Oval|
2027-03-12|2027-03-14|NASA|VIR|Sprint+HST||March to Grid, Full Course; crossover|Mid-Atlantic/Southeast
2027-03-12|2027-03-14|NASA|Sonoma|Sprint+HST|||NorCal
2027-03-12|2027-03-14|SCCA Regional|Summit Point|Sprint||Drivers' School for Competition License|Washington DC
2027-03-13|2027-03-14|Champcar|Dominion|Enduro|8+7 hrs|Old Dominion 8+7|
2027-03-13|2027-03-13|NASA|Hedge Hollow|HST||Track day|MidAmerica
2027-03-13|2027-03-14|SCCA Regional|Thunderhill|Sprint||Season Opener Regional 1 and 2|San Francisco
2027-03-13|2027-03-14|Chin|Barber|HST|||
2027-03-13|2027-03-14|Chin|Road Atlanta|HST|||
2027-03-13|2027-03-14|Chin|Homestead|HST|||
2027-03-17|2027-03-19|Carrera Cup NA|Sebring|Pro|||
2027-03-17|2027-03-18|David Murry|VIR|HST||Standard $1,599 or Standard+Unrestricted $1,999|
2027-03-17|2027-03-20|Mustang Challenge|Sebring|Pro|||
2027-03-17|2027-03-19|Pilot Challenge|Sebring|Pro|2 hrs||
2027-03-17|2027-03-19|Super Trofeo NA|Sebring|Pro||Temerario Super Trofeo debut|
2027-03-17|2027-03-20|WeatherTech|Sebring|Pro|12 hrs|75th Twelve Hours of Sebring|
2027-03-18|2027-03-21|NA Formula|Road Atlanta|Pro|||
2027-03-18|2027-03-21|SVRA|Road Atlanta|Sprint|||
2027-03-18|2027-03-21|Trans Am|Road Atlanta|Pro|||
2027-03-18|2027-03-21|Rush|Road Atlanta|Sprint||National Rd 1, with Racing America|
2027-03-19|2027-03-21|GR Cup|Arlington|Pro||With IndyCar, Grand Prix of Arlington|
2027-03-19|2027-03-21|Indy NXT|Arlington|Pro|||
2027-03-19|2027-03-21|IndyCar|Arlington|Pro|||
2027-03-19|2027-03-21|NASA|NJMP|HST||HPDE and competition school (Lightning)|Northeast
2027-03-19|2027-03-21|NASA|NCM|Sprint+Enduro+HST||Bourbon Barrel, TREC 3-hour, comp school; crossover|Great Lakes/Mid-South
2027-03-19|2027-03-21|NASA|Ozarks|Enduro+HST|8+7 hrs|TREC endurance, Friday open track and test day|MidAmerica
2027-03-19|2027-03-21|NASA|Burt Brothers|Sprint||East Track|Utah
2027-03-20|2027-03-21|Lemons|NOLA|Enduro|||
2027-03-20|2027-03-21|Lucky Dog|Harris Hill|Enduro||New for 2027|
2027-03-20|2027-03-21|MassTuning|Thompson|HST|||
2027-03-20|2027-03-21|NASA|Willow Springs|Sprint+HST||With competition school|SoCal
2027-03-20|2027-03-21|NASA|Attesa|Sprint+HST|||Arizona
2027-03-20|2027-03-21|SCCA Regional|CMP|Sprint||Double Regional and GRM Cup|Central Carolinas
2027-03-20|2027-03-21|SCCA Regional|Buttonwillow|Sprint||March Regional|Cal Club
2027-03-20|2027-03-21|FARA|Homestead|Sprint||Miami 500: GT/Prototype, Pro Spec Miata, Rush SR|
2027-03-20|2027-03-21|Rush|Homestead|Sprint||FARA East Coast Rd 3, at FARA Miami 500|
2027-03-26|2027-03-28|Porsche Sprint Challenge|Sonoma|Pro|||
2027-03-26|2027-03-28|Radical Cup|Sonoma|Pro|||
2027-03-26|2027-03-28|SCCA Hoosier+SCCA Regional|ECR|Sprint||Spring Fling Super Tour with test day; SWRRC regional points|Southern;Texas
2027-03-26|2027-03-28|SCCA Regional|Summit Point|Sprint||March MARRS Regional and test day|Washington DC
2027-03-26|2027-03-28|VDCA|VIR|Sprint||Wild Hare Run, with VRG|
2027-03-26|2027-03-28|Chin|Sebring|HST||Sun open track for skilled drivers|
2027-03-26|2027-03-28|BMW CCA|VIR|Sprint||Tarheel Chapter, NAC points, Blue Ridge Challenge, race school Mar 25-26|
2027-03-27|2027-03-27|Hooked On Driving|Laguna Seca|HST||Peeps and Performance (92 dB)|
2027-03-27|2027-03-27|MassTuning|Lime Rock|HST|||
2027-04-02|2027-04-04|GR Cup|Sonoma|Pro|||
2027-04-02|2027-04-04|GT World Challenge|Sonoma|Pro|3 hrs|SRO weekend, with GT America and GT4 America|
2027-04-02|2027-04-04|Gridlife|Thunderhill|Sprint||GRIDLIFE Thunderhill, season opener|
2027-04-02|2027-04-04|Indy NXT|Barber|Pro||Doubleheader|
2027-04-02|2027-04-04|IndyCar|Barber|Pro|||
2027-04-02|2027-04-04|McLaren Trophy|Barber|Pro||With IndyCar|
2027-04-02|2027-04-04|NASA|Roebling Road|Sprint+HST||Spring Brake, comp school|Southeast
2027-04-02|2027-04-04|SCCA Hoosier|VIR|Sprint||With test day; dual conference|Northeast
2027-04-02|2027-04-04|VP Racing Challenge|Barber|Pro|2 hrs|With IndyCar|
2027-04-02|2027-04-04|WRL|Thunderhill|Enduro|25 hrs|25 Hours of Thunderhill, with GRIDLIFE|
2027-04-02|2027-04-04|ZRS|Sebring|Enduro||With Ginetta Challenge|
2027-04-03|2027-04-03|Champcar|Daytona|Enduro|14 hrs|Daytona 14-Hour|
2027-04-03|2027-04-04|Hooked On Driving|Hedge Hollow|HST|||
2027-04-03|2027-04-04|SCCA Regional|Homestead|Sprint||Double Regional and Enduro|Florida
2027-04-03|2027-04-04|Chin|Road Atlanta|HST|||
2027-04-07|2027-04-08|David Murry|Road Atlanta|HST||Standard, $1,599|
2027-04-08|2027-04-11|Ferrari Challenge|Sonoma|Pro|||
2027-04-09|2027-04-11|COMMA|Hallett|Sprint||Rd 2 No Lift Challenge; plus HMRC High Speed Touring Rd 2|
2027-04-09|2027-04-11|NASA|ECR|Sprint+HST|||Texas
2027-04-09|2027-04-11|NASA|Ozarks|Sprint|||MidAmerica
2027-04-09|2027-04-11|Porsche Sprint Challenge|Laguna Seca|Pro||Series first at Laguna Seca|
2027-04-09|2027-04-11|SCCA Majors|World Wide Tech|Sprint+HST||Dorsey Schroeder Invitational Majors with GRM Cup; Friday test day and PDE track day|Mid-States
2027-04-10|2027-04-11|Lemons|Mid-Ohio|Enduro|||
2027-04-10|2027-04-11|MassTuning|Thompson|HST|||
2027-04-10|2027-04-10|NASA|Lime Rock|HST||HPDE only|Northeast
2027-04-10|2027-04-11|NASA|Summit Point|Sprint+HST||Spring Rumble, Main Course|Mid-Atlantic
2027-04-10|2027-04-11|SCCA Regional|Portland|Sprint||Triple Regional / Vintage|Oregon
2027-04-10|2027-04-11|Chin|Barber|HST|||
2027-04-16|2027-04-18|SCCA Regional|La Junta|Sprint||Ice Breaker Regional and Drivers' School|Colorado
2027-04-16|2027-04-18|Carrera Cup NA|Long Beach|Pro||With IndyCar and IMSA|
2027-04-16|2027-04-18|Gridlife|CMP|Sprint||GRIDLIFE South Carolina|
2027-04-16|2027-04-18|IndyCar|Long Beach|Pro|||
2027-04-16|2027-04-18|MassTuning|Watkins Glen|HST|||
2027-04-16|2027-04-18|NASA|Mid-Ohio|Sprint+Enduro+HST||TREC 4-hour|Great Lakes
2027-04-16|2027-04-18|NASA|Pacific Raceway|Sprint+HST||Fri comp school|Northwest
2027-04-16|2027-04-18|SCCA Regional|Blackhawk Farms|Sprint||CenDiv Drivers' School and Double Regional|Milwaukee
2027-04-16|2027-04-17|WeatherTech|Long Beach|Pro|100 min|GTP and GTD only|
2027-04-16|2027-04-18|NASA|NOLA|Sprint+HST||Friday open track; crossover|Gulf South/Mid-South
2027-04-16|2027-04-18|NASA|Burt Brothers|Sprint||West Track|Utah
2027-04-17|2027-04-18|Champcar|Gingerman|Enduro||Cookie Cutter Classic|
2027-04-17|2027-04-18|Lemons|Sonoma|Enduro||Sears Pointless|
2027-04-17|2027-04-18|NASA|Firebird|Sprint+HST||Firebird West|Arizona
2027-04-17|2027-04-18|NASA|Buttonwillow|Sprint+HST||Crossover (Classic layout)|SoCal/NorCal
2027-04-17|2027-04-18|SCCA Majors|Summit Point|Sprint|||Northeast
2027-04-17|2027-04-18|SCCA Regional|Roebling Road|Sprint||Regional|Buccaneer
2027-04-17|2027-04-18|Chin|Sebring|HST|||
2027-04-20|2027-04-20|Track Night|NJMP|HST||Lightning|
2027-04-21|2027-04-22|David Murry|Watkins Glen|HST||Limited attendance, $6,999|
2027-04-22|2027-04-25|HSR|Road Atlanta|Sprint||The Mitty|
2027-04-23|2027-04-25|NASA|Watkins Glen|Sprint|||Northeast
2027-04-23|2027-04-25|SCCA Hoosier|Hallett|Sprint||Green Country Grand Prix, two-day Super Tour; dual conference|Mid-States
2027-04-24|2027-04-25|Lemons|CMP|Enduro||Lemons Block Party|
2027-04-24|2027-04-25|Lucky Dog|Ridge|Enduro||Podium the Ridge|
2027-04-24|2027-04-25|NASA|Sebring|Sprint+HST|||Florida
2027-04-24|2027-04-25|NASA|Spring Mountain|Sprint+HST||Charleston Peak config|Nevada
2027-04-24|2027-04-25|SCCA Majors+SCCA Regional|Sonoma|Sprint||Majors with Restricted Regionals 3 and 4 (pending approval)|Western;San Francisco
2027-04-24|2027-04-25|FARA|Homestead|Sprint||Miami Grand Prix|
2027-04-24|2027-04-25|Rush|Homestead|Sprint||FARA East Coast Rd 4, at FARA Miami Grand Prix|
2027-04-24|2027-04-25|Chin|NCM|HST|||
2027-04-24|2027-04-25|Chin|G2 Motorsports Park|HST|||
2027-04-24|2027-04-25|NASA|Thunderhill|HST||HPDE only|NorCal
2027-04-24|2027-04-25|BMW CCA|CTMP|HST||BimmerWorld club racing school, Trillium Chapter|
2027-04-29|2027-04-29|MAX|Road America|HST||Open test day before WRL|
2027-04-29|2027-05-02|NA Formula|Sonoma|Pro|||
2027-04-29|2027-05-01|SVRA|Sonoma|Sprint|||
2027-04-29|2027-05-02|Trans Am|Sonoma|Pro||With TA West|
2027-04-29|2027-05-02|Rush|Sonoma|Sprint||National Rd 2 and West Coast Rd 1, with Racing America|
2027-04-30|2027-05-02|Carrera Cup NA|Miami|Pro||With F1, Miami Grand Prix|
2027-04-30|2027-05-02|F1|Miami|Pro|||
2027-04-30|2027-05-02|MX-5 Cup|Laguna Seca|Pro|||
2027-04-30|2027-05-02|Mustang Challenge|Laguna Seca|Pro|||
2027-04-30|2027-05-02|NASA|CMP|Sprint+HST||Sinko De Mayo|Southeast
2027-04-30|2027-05-02|SCCA Regional|Sebring|Sprint||Drivers' School and Regional|Central Florida
2027-04-30|2027-05-02|SCCA Regional|VIR|Sprint||Test day and Regional|North Carolina
2027-04-30|2027-05-02|Super Trofeo NA|Laguna Seca|Pro|||
2027-04-30|2027-05-02|WRL|Road America|Enduro|||
2027-04-30|2027-05-02|WeatherTech|Laguna Seca|Pro|2h 40m||
2027-04-30|2027-05-02|SCCA Majors|NJMP|Sprint||Jersey Devil Majors, with Friday test day|Northeast
2027-04-30|2027-05-02|BMW CCA|Summit Point|Sprint||National Capital Chapter, Premier, Blue Ridge Challenge|
2027-05-01|2027-05-02|Champcar|NOLA|Enduro||Big Easy Enduro|
2027-05-01|2027-05-02|Lemons|Pacific Raceway|Enduro|||
2027-05-01|2027-05-02|NASA|Inde|Sprint+HST|||Arizona
2027-05-01|2027-05-02|NASA|Hedge Hollow|Sprint|||MidAmerica
2027-05-01|2027-05-02|SCCA Majors|Blackhawk Farms|Sprint||Blackhawk Valley May Majors (pending approval)|Northern
2027-05-01|2027-05-02|Chin|Road Atlanta|HST|||
2027-05-01|2027-05-02|MassTuning|Palmer|HST||Sat CCW, Sun CW|
2027-05-06|2027-05-09|NA Formula|Laguna Seca|Pro|||
2027-05-06|2027-05-08|SVRA|Laguna Seca|Sprint|||
2027-05-06|2027-05-09|Trans Am|Laguna Seca|Pro||With TA West|
2027-05-06|2027-05-08|ZRS|Road Atlanta|Enduro||With Ginetta Challenge|
2027-05-07|2027-05-09|GR Cup|COTA|Pro|||
2027-05-07|2027-05-09|GT World Challenge|COTA|Pro|8 hrs|Texas 8 Hour (Intercontinental GT Challenge)|
2027-05-07|2027-05-08|IndyCar|Kansas|Pro||Oval|
2027-05-07|2027-05-07|MassTuning|Thompson|HST||Nightshift|
2027-05-07|2027-05-09|SOVREN|Pacific Raceway|Sprint||Spring Sprints|
2027-05-08|2027-05-09|Lemons|Road America|Enduro|||
2027-05-08|2027-05-09|NASA|Thunderhill|Sprint||Per nasanorcal.com; not yet on NASA's event system|NorCal
2027-05-08|2027-05-09|SCCA Hoosier|Portland|Sprint|||Western
2027-05-13|2027-05-15|Indy NXT|Indy|Pro||Road course|
2027-05-13|2027-05-15|IndyCar|Indy|Pro||Road course|
2027-05-13|2027-05-15|USF Pro|Indy|Pro||Road course|
2027-05-13|2027-05-16|VRG|Summit Point|Sprint||Jefferson 500 (Jefferson Circuit)|
2027-05-14|2027-05-16|NASA|NJMP|HST||HPDE only (Lightning)|Northeast
2027-05-14|2027-05-16|SCCA Hoosier|Mid-Ohio|Sprint|||Northern
2027-05-14|2027-05-16|FARA|Sebring|Sprint||Sebring 200|
2027-05-14|2027-05-16|Rush|Sebring|Sprint||FARA East Coast Rd 5, at FARA Sebring 200|
2027-05-14|2027-05-16|BMW CCA|Watkins Glen|Sprint||Genesee Valley Chapter, Premier, CanAm Challenge|
2027-05-14|2027-05-16|NASA|Burt Brothers|Sprint||East Track|Utah
2027-05-14|2027-05-16|NASA|VIR|Sprint||HyperFest, Full Course|Mid-Atlantic
2027-05-15|2027-05-16|Champcar|Harris Hill|Enduro||Harris Hill Spring Double|
2027-05-15|2027-05-16|Lucky Dog|AMP|Enduro||Who Let the Dawgs Out!|
2027-05-15|2027-05-16|SCCA Regional|Buttonwillow|Sprint||May Regional|Cal Club
2027-05-15|2027-05-16|SCCA Regional|NHMS|Sprint||Opening Weekend Regional and Club Race Experience|New England
2027-05-15|2027-05-16|Chin|Ozarks|HST|||
2027-05-17|2027-05-18|Chin|Watkins Glen|HST|||
2027-05-20|2027-05-23|Ferrari Challenge|COTA|Pro|||
2027-05-20|2027-05-22|Radical Cup|Road Atlanta|Pro||With GRIDLIFE Special Stage ATL|
2027-05-20|2027-05-23|SVRA|Road America|Sprint|||
2027-05-20|2027-05-23|Rush|Road America|Sprint||National Rd 3, with Racing America and SVRA|
2027-05-21|2027-05-23|GR Cup|Watkins Glen|Pro||First GR Cup visit to the Glen|
2027-05-21|2027-05-23|GT World Challenge|Watkins Glen|Pro|3 hrs|SRO's return to the Glen|
2027-05-21|2027-05-22|Gridlife|Road Atlanta|Sprint||GRIDLIFE Special Stage ATL, with Radical Cup|
2027-05-21|2027-05-23|NASA|Mid-Ohio|Sprint+Enduro+HST||TREC 4-hour|Great Lakes
2027-05-21|2027-05-23|Porsche Sprint Challenge|Barber|Pro|||
2027-05-22|2027-05-23|Lemons|Hallett|Enduro||Lemons Hallettosis; Friday test day by HMRC|
2027-05-22|2027-05-23|Lucky Dog|Buttonwillow|Enduro||Doggone Buttonwillow|
2027-05-22|2027-05-23|NASA|Willow Springs|Sprint+HST|||SoCal
2027-05-22|2027-05-23|SCCA Majors|Pueblo|Sprint|||Mid-States
2027-05-22|2027-05-23|SCCA Regional|Thunderhill|Sprint||Regional with GRM Cup|San Francisco
2027-05-22|2027-05-23|Chin|Sebring|HST|||
2027-05-22|2027-05-22|MassTuning|Pocono|HST||Mega Course|
2027-05-23|2027-05-23|NASA|Portland|Sprint+HST||One-day event|Northwest
2027-05-27|2027-05-29|SVRA|Lime Rock|Sprint|||
2027-05-27|2027-05-29|Trans Am|Lime Rock|Pro|||
2027-05-27|2027-05-28|USF Pro|IRP|Pro||Oval|
2027-05-28|2027-05-30|COMMA|Hallett|Sprint||Rd 3 Race of the Mother Cluckers; plus HMRC High Speed Touring Rd 3|
2027-05-28|2027-05-30|IndyCar|Indy|Pro||Indianapolis 500|
2027-05-28|2027-05-30|SCCA Regional|Brainerd|Sprint||Harvey West Double Divisional|Land O'Lakes
2027-05-28|2027-05-30|SCCA Majors+SCCA Regional|MSR Houston|Sprint||Fun in the Sun Majors; SWRRC regional points|Southern;Houston
2027-05-28|2027-05-30|NASA|Sonoma|Sprint+HST|||NorCal
2027-05-28|2027-05-30|SCCA Majors+SCCA Regional|Pacific Raceway|Sprint||Pacific Grand Prix Majors and Regional, with Friday test day|Western;Northwest
2027-05-28|2027-05-28|Hooked On Driving|Laguna Seca|HST||Corkscrew Camaraderie (92 dB)|
2027-05-29|2027-05-30|Champcar|Watkins Glen|Enduro||Watkins Glen Double 7|
2027-05-29|2027-05-30|Lemons|Thunderhill|Enduro|25 hrs|The 25:01|
2027-05-29|2027-05-30|NASA|Sebring|Sprint+HST|||Florida
2027-05-29|2027-05-30|SCCA Majors|CMP|Sprint|||Southeast
2027-05-29|2027-05-30|SCCA Regional|Waterford Hills|Sprint||Jerry Shiloff Memorial Regionals|Detroit
2027-05-31|2027-06-01|Chin|Mid-Ohio|HST|||
2027-05-31|2027-06-01|Chin|VIR|HST|||
2027-06-03|2027-06-03|MAX|Daytona|HST||Open test day before WRL|
2027-06-04|2027-06-06|Gridlife|Gingerman|Sprint||GRIDLIFE Midwest Festival|
2027-06-04|2027-06-06|Indy NXT|Detroit|Pro|||
2027-06-04|2027-06-06|IndyCar|Detroit|Pro|||
2027-06-04|2027-06-05|MassTuning|Thompson|HST||Sat is Nightshift|
2027-06-04|2027-06-06|SCCA Regional|Sebring|Sprint||Test day and Regional|Central Florida
2027-06-04|2027-06-05|WRL|Daytona|Enduro|14 hrs|Finishes under the lights|
2027-06-04|2027-06-05|WeatherTech|Detroit|Pro|100 min|GTP and GTD Pro only|
2027-06-04|2027-06-06|ZRS|Watkins Glen|Enduro||With Ginetta Challenge|
2027-06-04|2027-06-04|Hooked On Driving|Sonoma|HST||Summer Shakedown|
2027-06-05|2027-06-06|Hooked On Driving|Hallett|HST||Sooner State Summer Classic|
2027-06-05|2027-06-06|Lemons|NJMP|Enduro|||
2027-06-05|2027-06-05|NASA|Firebird|HST||HPDE, TA and TT, morning only (Firebird East)|Arizona
2027-06-05|2027-06-06|NASA|Road Atlanta|Sprint+HST||Turn7Gurl Flatten The Curve, crossover|Southeast/Texas/Gulf South
2027-06-05|2027-06-06|SOVREN|Spokane|Sprint||Festival of Speed|
2027-06-05|2027-06-06|BMW CCA|NJMP|Sprint||Lightning circuit, DelVal Chapter, CanAm Challenge|
2027-06-07|2027-06-07|MassTuning|Watkins Glen|HST||Premium track day, price TBA|
2027-06-08|2027-06-09|David Murry|Watkins Glen|HST||Limited attendance, $6,999|
2027-06-10|2027-06-13|HSR|Watkins Glen|Sprint||Classic 6 Hour and Glen Historics|
2027-06-10|2027-06-13|NA Formula|Indy|Pro||NA3 only|
2027-06-10|2027-06-12|SVRA|Indy|Sprint|||
2027-06-10|2027-06-13|Trans Am|Indy|Pro|||
2027-06-11|2027-06-13|Indy NXT|World Wide Tech|Pro|||
2027-06-11|2027-06-13|IndyCar|World Wide Tech|Pro|||
2027-06-11|2027-06-13|NASA|NJMP|Sprint||Thunderbolt, preliminary date|Northeast
2027-06-11|2027-06-12|NASA|Ozarks|Enduro+HST|10 hrs|TREC endurance, with open track day|MidAmerica
2027-06-11|2027-06-13|Pilot Challenge|Mid-Ohio|Pro|4 hrs|Pilot Challenge headline event|
2027-06-11|2027-06-13|Porsche Sprint Challenge|VIR|Pro|||
2027-06-11|2027-06-13|SCCA Hoosier|Road America|Sprint||June Sprints|Northern
2027-06-11|2027-06-12|SCCA Regional|Lime Rock|Sprint||Paddock Crawl Regionals|New England
2027-06-11|2027-06-13|SCCA Regional|Summit Point|Sprint||June MARRS Regional and test day|Washington DC
2027-06-11|2027-06-13|USF Pro|Mid-Ohio|Pro||USF Juniors with IMSA|
2027-06-11|2027-06-13|VP Racing Challenge|Mid-Ohio|Pro|2 hrs||
2027-06-12|2027-06-13|Champcar|Autobahn|Enduro||Joliet Grand Prix|
2027-06-12|2027-06-13|Lemons|High Plains|Enduro|||
2027-06-12|2027-06-13|Lucky Dog|Brainerd|Enduro||New for 2027|
2027-06-12|2027-06-13|NASA|Buttonwillow|Sprint+HST|||SoCal
2027-06-12|2027-06-13|Chin|Sebring|HST|||
2027-06-12|2027-06-13|NASA|Nashville Superspeedway|Sprint+HST||Papaya Forever, with open track|Mid-South
2027-06-17|2027-06-20|NA Formula|Mid-Ohio|Pro|||
2027-06-17|2027-06-19|SVRA|Mid-Ohio|Sprint|||
2027-06-17|2027-06-20|Trans Am|Mid-Ohio|Pro|||
2027-06-17|2027-06-20|Rush|Mid-Ohio|Sprint||National Rd 4, with Racing America|
2027-06-18|2027-06-20|GR Cup|Road Atlanta|Pro|||
2027-06-18|2027-06-20|GT World Challenge|Road Atlanta|Pro|3 hrs||
2027-06-18|2027-06-20|NASA|Gingerman|Sprint+Enduro+HST||With TREC 4 hour and comp school|Great Lakes
2027-06-18|2027-06-20|SCCA Hoosier|Watkins Glen|Sprint|||Northeast
2027-06-18|2027-06-20|BMW CCA|Roebling Road|Sprint||Peachtree Chapter, Premier, Southern Challenge|
2027-06-18|2027-06-20|NASA|Burt Brothers|Sprint+Enduro||Outer Track; Sunchaser 6-hour enduro Sat 6 pm to midnight|Utah
2027-06-19|2027-06-20|NASA|Summit Point|Sprint+HST||June Joust|Mid-Atlantic
2027-06-19|2027-06-19|SCCA Regional|Portland|Sprint||Double Regional / Vintage (1 day)|Oregon
2027-06-19|2027-06-20|Hooked On Driving|Thunderhill|HST||2 Days of Thunder..hill, 3-Mile|
2027-06-24|2027-06-27|Ferrari Challenge|CTMP|Pro|||
2027-06-24|2027-06-27|MX-5 Cup|Road America|Pro||With IndyCar, XPEL Grand Prix|
2027-06-24|2027-06-26|McLaren Trophy|Watkins Glen|Pro|||
2027-06-24|2027-06-25|Pilot Challenge|Watkins Glen|Pro|2 hrs||
2027-06-24|2027-06-27|Radical Cup|Road America|Pro|||
2027-06-24|2027-06-26|Super Trofeo NA|Watkins Glen|Pro|||
2027-06-24|2027-06-27|USF Pro|Road America|Pro|||
2027-06-24|2027-06-27|WeatherTech|Watkins Glen|Pro|6 hrs|Sahlen's Six Hours of The Glen|
2027-06-25|2027-06-27|COMMA|Hallett|Sprint||Rd 4 Who's Your Daddy 500|
2027-06-25|2027-06-27|Indy NXT|Road America|Pro||Doubleheader|
2027-06-25|2027-06-27|IndyCar|Road America|Pro|||
2027-06-25|2027-06-26|Lucky Dog|VIR|Enduro||VIRginia is for Lucky Dawg Lovers|
2027-06-25|2027-06-27|SCCA Regional|Laguna Seca|Sprint||Regional 7 and 8|San Francisco
2027-06-25|2027-06-27|SCCA Regional|NJMP|Sprint||Summer Lightning Regional, test day, drivers' school|South Jersey
2027-06-25|2027-06-27|SCCA Regional|Daytona|Sprint||Test day, Regional, Enduro|Central Florida
2027-06-25|2027-06-27|SOVREN|Pacific Raceway|Sprint||Pacific Northwest Historics|
2027-06-25|2027-06-27|SVRA|Portland|Sprint|||
2027-06-25|2027-06-27|Trans Am West|Portland|Pro||Doubleheader|
2027-06-25|2027-06-27|Rush|Portland|Sprint||West Coast Rd 2, with Trans Am West|
2027-06-25|2027-06-27|SCCA Majors|Connellsville|Sprint||Steel Cities Majors and test day; pending government approval|Northeast
2027-06-25|2027-06-25|MassTuning|NHMS|HST||South Oval|
2027-06-26|2027-06-27|NASA|Hedge Hollow|Sprint||Outer loop|MidAmerica
2027-06-26|2027-06-27|NASA|Oregon Raceway Park|Sprint+HST|||Northwest
2027-06-26|2027-06-27|SCCA Majors+SCCA Regional|Roebling Road|Sprint||SEDIV Majors and Double SARRC|Southeast;Buccaneer
2027-06-27|2027-06-28|Chin|VIR|HST|||
2027-06-27|2027-06-27|MassTuning|NHMS|HST||South Oval|
2027-07-01|2027-07-04|USF Pro|Mid-Ohio|Pro|||
2027-07-02|2027-07-04|Indy NXT|Mid-Ohio|Pro||Doubleheader|
2027-07-02|2027-07-04|IndyCar|Mid-Ohio|Pro|||
2027-07-02|2027-07-04|NASA|CMP|Sprint+HST||Firecracker Run|Southeast
2027-07-02|2027-07-04|Porsche Sprint Challenge|Watkins Glen|Pro||Plus 100-min Endurance Challenge race|
2027-07-02|2027-07-04|SVRA|Pacific Raceway|Sprint|||
2027-07-02|2027-07-04|Trans Am West|Pacific Raceway|Pro||Doubleheader|
2027-07-02|2027-07-04|VP Racing Challenge|Watkins Glen|Pro|3 hrs||
2027-07-02|2027-07-04|Rush|Pacific Raceway|Sprint||West Coast Rd 3, with Trans Am West|
2027-07-02|2027-07-03|Chin|Summit Point|HST|||
2027-07-03|2027-07-04|Hooked On Driving|NCCAR|HST||July 4th Weekend Bash|
2027-07-03|2027-07-04|SCCA Majors|High Plains|Sprint|||Mid-States
2027-07-03|2027-07-04|SCCA Regional|Blackhawk Farms|Sprint||Fire Cracker Regional|Milwaukee
2027-07-05|2027-07-06|Chin|Watkins Glen|HST|||
2027-07-08|2027-07-11|NA Formula|Road America|Pro|||
2027-07-08|2027-07-10|Pilot Challenge|CTMP|Pro|2 hrs||
2027-07-08|2027-07-11|Trans Am|Road America|Pro||Doubleheader|
2027-07-09|2027-07-11|MX-5 Cup|CTMP|Pro|||
2027-07-09|2027-07-10|SCCA Majors|Thompson|Sprint|||Northeast
2027-07-09|2027-07-10|USF Pro|Lime Rock|Pro||USF Juniors|
2027-07-09|2027-07-11|WeatherTech|CTMP|Pro|2h 40m|LMP2, GTD Pro and GTD|
2027-07-09|2027-07-11|ZRS|VIR|Enduro||With Ginetta Challenge|
2027-07-10|2027-07-11|Champcar|High Plains|Enduro||Mile High Mayhem|
2027-07-10|2027-07-11|SCCA Majors|Ozarks|Sprint|||Mid-States
2027-07-10|2027-07-10|Chin|Sebring|HST|||
2027-07-10|2027-07-11|SCCA Regional|Portland|Sprint||FOPIR Rose Cup Races|Oregon
2027-07-10|2027-07-11|BMW CCA|Summit Point|Sprint||New Jersey Chapter, Blue Ridge Challenge|
2027-07-14|2027-07-15|David Murry|VIR|HST||Limited attendance, $6,999|
2027-07-14|2027-07-18|NASA|Sonoma|Sprint||NASA Championships|National
2027-07-15|2027-07-19|Ferrari Challenge|Indy|Pro|||
2027-07-15|2027-07-18|Radical Cup|Watkins Glen|Pro|||
2027-07-15|2027-07-18|Trans Am|Watkins Glen|Pro|||
2027-07-15|2027-07-18|Rush|Watkins Glen|Sprint||National Rd 5, with Trans Am|
2027-07-15|2027-07-15|MassTuning|Thompson|HST||Premium track day, price TBA|
2027-07-16|2027-07-17|NASA|Lime Rock|Sprint||Preliminary date|Northeast
2027-07-16|2027-07-18|SCCA Regional|Summit Point|Sprint||July MARRS Regional and test day|Washington DC
2027-07-17|2027-07-18|Hooked On Driving|Hedge Hollow|HST|||
2027-07-17|2027-07-18|Lemons|Autobahn|Enduro|||
2027-07-17|2027-07-18|SCCA Majors|Gingerman|Sprint|||Northern
2027-07-17|2027-07-18|SCCA Regional|Road Atlanta|Sprint||Regional|Atlanta
2027-07-17|2027-07-18|FARA|Sebring|Sprint||Pro Spec Miata Championship|
2027-07-17|2027-07-18|Chin|Ozarks|HST|||
2027-07-19|2027-07-20|David Murry|Road America|HST||Limited attendance, $6,999|
2027-07-22|2027-07-22|MAX|Road Atlanta|HST||Open test day before WRL|
2027-07-23|2027-07-24|Champcar|Lime Rock|Enduro||New England Enduro (Fri/Sat)|
2027-07-23|2027-07-25|Gridlife|Watkins Glen|Sprint||Summer Apex, with Mustang Cup USA|
2027-07-23|2027-07-25|NASA|Ozarks|Sprint||Outer loop|MidAmerica
2027-07-23|2027-07-25|WRL|Road Atlanta|Enduro|||
2027-07-24|2027-07-25|Lucky Dog|Portland|Enduro|||
2027-07-24|2027-07-25|SCCA Majors|Road America|Sprint|||Northern
2027-07-24|2027-07-25|SCCA Regional|Nelson Ledges|Sprint||Christmas in July Regional (with Neohio Region)|Mahoning Valley
2027-07-24|2027-07-25|SCCA Regional|NHMS|Sprint||Racing Against Leukemia Regionals|New England
2027-07-26|2027-07-26|MassTuning|Lime Rock|HST|||
2027-07-28|2027-07-29|Chin|Watkins Glen|HST|||
2027-07-29|2027-08-01|USF Pro|Portland|Pro|||
2027-07-30|2027-08-01|COMMA|Hallett|Sprint||Rd 5 Hot August Nights|
2027-07-30|2027-07-31|Indy NXT|Portland|Pro|||
2027-07-30|2027-08-01|IndyCar|Portland|Pro|||
2027-07-30|2027-07-31|MassTuning|Thompson|HST||Sat is Nightshift|
2027-07-30|2027-08-01|NASA|Gingerman|Sprint+Enduro+HST||TREC 4-hour|Great Lakes
2027-07-30|2027-08-01|SCCA Regional|Daytona|Sprint||Test day and Regional|Central Florida
2027-07-30|2027-08-01|SCCA Regional|Watkins Glen|Sprint||July Sprints Regional|Glen
2027-07-30|2027-08-01|NASA|Burt Brothers|Sprint||QuadDuro|Utah
2027-07-31|2027-08-01|Champcar|VIR|Enduro||VIR Full Course|
2027-07-31|2027-08-01|Hooked On Driving|CMP|HST||Summer of Speed|
2027-07-31|2027-08-01|NASA|Sebring|Sprint+HST|||Florida
2027-07-31|2027-08-01|Chin|Barber|HST|||
2027-08-05|2027-08-07|Carrera Cup NA|Road America|Pro||Moved with the IMSA weekend from Jul 28–31|
2027-08-05|2027-08-08|Pilot Challenge|Road America|Pro|2 hrs|Moved with the IMSA weekend|
2027-08-05|2027-08-07|Super Trofeo NA|Road America|Pro|||
2027-08-05|2027-08-08|WeatherTech|Road America|Pro|6 hrs|Moved a week later from Jul 29–Aug 1|
2027-08-06|2027-08-08|Porsche Sprint Challenge|Road America|Pro||Plus 4-hour Endurance Challenge race|
2027-08-07|2027-08-08|Lemons|Thompson|Enduro|||
2027-08-07|2027-08-08|SCCA Regional|Brainerd|Sprint||Mid-Summer Double Divisional|Land O'Lakes
2027-08-07|2027-08-08|SCCA Regional|Mid-Ohio|Sprint||Sprints Regional|Ohio Valley
2027-08-07|2027-08-07|Chin|Sebring|HST|||
2027-08-09|2027-08-10|David Murry|Road America|HST||Limited attendance, $6,999|
2027-08-13|2027-08-15|NASA|NJMP|Sprint||Thunderbolt; crossover|Northeast/Mid-Atlantic
2027-08-13|2027-08-15|VP Racing Challenge|Road America|Pro|2 hrs||
2027-08-13|2027-08-15|BMW CCA|Mid-Ohio|Sprint||Buckeye Chapter, Premier, Blue Ridge Challenge|
2027-08-14|2027-08-15|SCCA Regional|Homestead|Sprint||Double Regional|Florida
2027-08-14|2027-08-15|Chin|Road Atlanta|HST|||
2027-08-19|2027-08-19|MAX|Watkins Glen|HST||Open test day before WRL|
2027-08-20|2027-08-21|Gridlife|Lime Rock|Sprint||Circuit Legends|
2027-08-20|2027-08-22|INEX Legends|Charlotte ROVAL|Sprint||ROVAL Rumble, plus Bandolero Road Course Nationals|
2027-08-20|2027-08-22|MX-5 Cup|VIR|Pro|||
2027-08-20|2027-08-22|McLaren Trophy|VIR|Pro|||
2027-08-20|2027-08-22|Mustang Challenge|VIR|Pro|||
2027-08-20|2027-08-22|NASA|Hallett|Sprint||Crossover|Texas/MidAmerica
2027-08-20|2027-08-22|NASA|Mid-Ohio|Sprint+Enduro+HST||TREC 4-hour, comp school|Great Lakes
2027-08-20|2027-08-21|Pilot Challenge|VIR|Pro|2 hrs||
2027-08-20|2027-08-22|WRL|Watkins Glen|Enduro|||
2027-08-20|2027-08-22|WeatherTech|VIR|Pro|2h 40m|GTD Pro and GTD only|
2027-08-21|2027-08-21|Champcar|Thompson|Enduro|14 hrs|Thompson 14-Hour|
2027-08-21|2027-08-22|Lucky Dog|Road Atlanta|Enduro||New for 2027|
2027-08-21|2027-08-22|SCCA Majors|Grattan|Sprint|||Northern
2027-08-21|2027-08-22|SCCA Majors|High Plains|Sprint|||Mid-States
2027-08-21|2027-08-22|SCCA Regional|Road America|Sprint||Kettle Moraine Double Regional|Chicago
2027-08-21|2027-08-22|Hooked On Driving|Sonoma|HST||Summer Sendoff|
2027-08-25|2027-08-25|MassTuning|Watkins Glen|HST|||
2027-08-26|2027-08-29|Ferrari Challenge|Watkins Glen|Pro|||
2027-08-27|2027-08-29|GR Cup|Road America|Pro|||
2027-08-27|2027-08-29|GT World Challenge|Road America|Pro|3 hrs||
2027-08-27|2027-08-28|Indy NXT|Milwaukee Mile|Pro|||
2027-08-27|2027-08-29|IndyCar|Milwaukee Mile|Pro||Oval doubleheader|
2027-08-27|2027-08-28|USF Pro|Milwaukee Mile|Pro||Oval|
2027-08-27|2027-08-29|NASA|Burt Brothers|Sprint||West Track|Utah
2027-08-28|2027-08-29|Lemons|Pacific Raceway|Enduro|||
2027-08-28|2027-08-30|SCCA Hoosier|Barber|Sprint||Season finale, Sat–Mon; Majors Tour list shows Aug 27–29|Southeast
2027-08-28|2027-08-29|SCCA Regional|Brainerd|Sprint||Jack Pines Sprints|Land O'Lakes
2027-08-28|2027-08-28|SCCA Regional|Thompson|Sprint||Midnight Madness Regional|New England
2027-08-28|2027-08-29|SCCA Regional|Nelson Ledges|Sprint||Drivers' School and Regional|Steel Cities
2027-08-28|2027-08-29|MassTuning|Palmer|HST||Sat CCW, Sun CW|
2027-08-30|2027-08-31|Chin|Mid-Ohio|HST|||
2027-09-01|2027-09-02|David Murry|Road America|HST||Standard, $1,599|
2027-09-02|2027-09-05|USF Pro|Laguna Seca|Pro|||
2027-09-03|2027-09-05|Champcar|Mid-Ohio|Enduro||Ohio Grand Prix|
2027-09-03|2027-09-05|Indy NXT|Laguna Seca|Pro||Doubleheader, finale|
2027-09-03|2027-09-05|IndyCar|Laguna Seca|Pro||Season finale|
2027-09-03|2027-09-05|NASA|Roebling Road|Sprint+HST||Savannah Sizzler, crossover|Southeast/Florida
2027-09-03|2027-09-06|SCCA Regional|Summit Point|Sprint||Labor Day MARRS Spectacular|Washington DC
2027-09-03|2027-09-05|SCCA Regional|Sebring|Sprint||Test day, Regional, Enduro|Central Florida
2027-09-03|2027-09-05|SCCA Regional|Sonoma|Sprint||Championship Regional 9 and 10|San Francisco
2027-09-04|2027-09-05|David Murry|Indy|HST||Limited attendance, $12,999|
2027-09-04|2027-09-05|Hooked On Driving|Ozarks|HST||Labor Day|
2027-09-04|2027-09-05|Lemons|Gingerman|Enduro|||
2027-09-04|2027-09-05|SOVREN|Portland|Sprint||Columbia River Classic|
2027-09-06|2027-09-07|Chin|Watkins Glen|HST||Labor Day at the Glen|
2027-09-09|2027-09-12|Radical Cup|VIR|Pro||Season finale, with GRIDLIFE Virginia Festival|
2027-09-09|2027-09-12|SVRA|Watkins Glen|Sprint|||
2027-09-10|2027-09-12|GT World Challenge|Barber|Pro|3 hrs||
2027-09-10|2027-09-12|Gridlife|VIR|Sprint||GRIDLIFE Virginia Festival, first visit to VIR|
2027-09-10|2027-09-12|Lucky Dog|Ridge|Enduro||DawgFest|
2027-09-10|2027-09-12|McLaren Trophy|COTA|Pro||With WEC Lone Star Le Mans|
2027-09-10|2027-09-12|Mustang Challenge|COTA|Pro||With WEC Lone Star Le Mans|
2027-09-10|2027-09-12|NASA|Autobahn|Sprint+Enduro+HST||South Course, TREC 4-hour|Great Lakes
2027-09-10|2027-09-12|NASA|Ozarks|Enduro+HST|8+7 hrs|TREC endurance, with open track day|MidAmerica
2027-09-10|2027-09-12|Porsche Sprint Challenge|Road Atlanta|Pro||Plus 100-min Endurance Challenge race|
2027-09-10|2027-09-12|VDCA|CMP|Sprint||Carolina in the Fall|
2027-09-10|2027-09-12|VP Racing Challenge|Road Atlanta|Pro|3 hrs||
2027-09-10|2027-09-10|Chin|Sebring|HST||Open track, skilled drivers|
2027-09-10|2027-09-11|BMW CCA|Summit Point|HST||Time trial on the Shenandoah circuit, National Capital Chapter|
2027-09-10|2027-09-12|BMW CCA|CMP|Sprint||Tarheel Chapter, Premier, Southern Challenge, date not yet confirmed|
2027-09-11|2027-09-12|Lemons|High Plains|Enduro|24 hrs|High Plains Drifter|
2027-09-11|2027-09-12|SCCA Regional|Autobahn|Sprint||Autobahn Classic Regional|Chicago
2027-09-11|2027-09-12|SCCA Regional|Palmer|Sprint||Pig Roast Regionals|New England
2027-09-11|2027-09-12|NASA|Summit Point|Sprint+HST||Fall Brawl, Main Course; crossover|Mid-Atlantic/Northeast
2027-09-11|2027-09-11|MassTuning|Pocono|HST||Mega Course|
2027-09-17|2027-09-19|HSR|Road Atlanta|Sprint||Classic 10 Hour and Fall Historics|
2027-09-17|2027-09-19|MX-5 Cup|Indy|Pro||Season finale|
2027-09-17|2027-09-17|MassTuning|Thompson|HST||Nightshift|
2027-09-17|2027-09-19|NASA|NOLA|Sprint||Crossover|Texas/Gulf South
2027-09-17|2027-09-18|Pilot Challenge|Indy|Pro|2 hrs||
2027-09-17|2027-09-19|Super Trofeo NA|Indy|Pro|||
2027-09-17|2027-09-19|WRL|Burt Brothers|Enduro||Western Championship finale|
2027-09-17|2027-09-19|WeatherTech|Indy|Pro|2h 40m|Battle on the Bricks|
2027-09-18|2027-09-18|Champcar|Sebring|Enduro|14 hrs|Sebring 14-Hour|
2027-09-18|2027-09-19|Lemons|NCM|Enduro|||
2027-09-18|2027-09-19|SCCA Regional|Portland|Sprint||Triple Regional / Vintage|Oregon
2027-09-18|2027-09-19|Hooked On Driving|Thunderhill|HST||Throttlefest, 3-Mile|
2027-09-20|2027-09-20|MassTuning|Lime Rock|HST||Premium track day, price TBA|
2027-09-23|2027-09-25|Pilot Challenge|Lime Rock|Pro|2 hrs|Northeast Grand Prix headline event|
2027-09-23|2027-09-25|VP Racing Challenge|Lime Rock|Pro|90 min|Season finale|
2027-09-24|2027-09-26|COMMA|Hallett|Sprint||Rd 6 It's Clutch Time|
2027-09-24|2027-09-26|SCCA Regional|NJMP|Sprint||Jersey Road Racing Classic Regional|South Jersey
2027-09-24|2027-09-26|SCCA Regional|Daytona|Sprint||Invitational Regional and Enduro|Central Florida
2027-09-24|2027-09-26|VRG|Watkins Glen|Sprint|||
2027-09-24|2027-09-26|SCCA Majors+SCCA Regional|MSR Cresson|Sprint||Fall Fest Majors; SWRRC regional points|Southern;Texas
2027-09-24|2027-09-26|BMW CCA|Watkins Glen|Sprint||National race, Premier, CanAm Challenge, race school Sep 22-23|
2027-09-25|2027-09-26|Champcar|Harris Hill|Enduro||Harris Hill Fall Double|
2027-09-25|2027-09-26|Lucky Dog|CMP|Enduro|||
2027-09-25|2027-09-25|NASA|Pocono|HST||HPDE only|Northeast
2027-09-25|2027-09-26|SCCA Regional|Buttonwillow|Sprint||September Regional|Cal Club
2027-09-25|2027-09-26|SOVREN|Pacific Raceway|Sprint||Fall Finale|
2027-09-27|2027-09-28|Chin|Road America|HST||Date may move to Sep 11-12|
2027-09-28|2027-09-29|David Murry|Road Atlanta|HST||Limited attendance, $6,999|
2027-09-29|2027-09-30|Chin|Watkins Glen|HST|||
2027-09-29|2027-10-03|Rush|VIR|Sprint||National Rd 6, with Racing America|
2027-09-30|2027-10-01|David Murry|Road Atlanta|HST||Limited attendance, $6,999|
2027-09-30|2027-10-03|NA Formula|VIR|Pro|||
2027-09-30|2027-10-02|SVRA|VIR|Sprint|||
2027-09-30|2027-10-03|Trans Am|VIR|Pro|||
2027-09-30|2027-10-03|USF Pro|Road America|Pro||Finale|
2027-10-01|2027-10-03|GR Cup|Indy|Pro||Season finale|
2027-10-01|2027-10-03|GT World Challenge|Indy|Pro|3 hrs|SRO season finale|
2027-10-01|2027-10-03|NASA|Pacific Raceway|Sprint+HST|||Northwest
2027-10-01|2027-10-02|SCCA Regional|Thompson|Sprint||Championship Weekend Regional and Vintage|New England
2027-10-01|2027-10-03|NASA|Burt Brothers|Sprint||Outer Track|Utah
2027-10-02|2027-10-03|Hooked On Driving|Hedge Hollow|HST|||
2027-10-02|2027-10-03|Lemons|Buttonwillow|Enduro|||
2027-10-02|2027-10-03|SCCA Regional|Thunderhill|Sprint||Regional 11 and 12|San Francisco
2027-10-02|2027-10-03|Chin|Road Atlanta|HST|||
2027-10-02|2027-10-03|Chin|Sebring|HST|||
2027-10-06|2027-10-08|Carrera Cup NA|Road Atlanta|Pro|||
2027-10-06|2027-10-08|Mustang Challenge|Road Atlanta|Pro||Season finale|
2027-10-06|2027-10-08|Pilot Challenge|Road Atlanta|Pro|2 hrs|Season finale|
2027-10-06|2027-10-09|WeatherTech|Road Atlanta|Pro|10 hrs|30th Petit Le Mans|
2027-10-08|2027-10-10|Gridlife|Road America|Sprint||Late Apex Festival, season finale|
2027-10-08|2027-10-10|NASA|Sebring|Sprint+Enduro+HST||Friday 4-hour enduro|Florida
2027-10-08|2027-10-10|NASA|Watkins Glen|Sprint||Preliminary date|Northeast
2027-10-08|2027-10-10|SCCA Regional|Summit Point|Sprint||October MARRS Regional and test day|Washington DC
2027-10-08|2027-10-10|Chin|Daytona|HST||Fri open track for skilled drivers|
2027-10-09|2027-10-10|Lucky Dog|Chuckwalla|Enduro|||
2027-10-09|2027-10-10|SCCA Regional|Blackhawk Farms|Sprint||That Loooong Race|Chicago
2027-10-09|2027-10-10|SCCA Regional|La Junta|Sprint||In Search of the Great Pumpkin Regional|Colorado
2027-10-09|2027-10-10|SCCA Regional|Mid-Ohio|Sprint||Autumn Classic Double Regional|Ohio Valley
2027-10-09|2027-10-10|MassTuning|Palmer|HST||Sat CCW, Sun CW|
2027-10-10|2027-10-11|Chin|VIR|HST|||
2027-10-14|2027-10-14|MAX|Sebring|HST||Open test day before WRL|
2027-10-14|2027-10-17|NA Formula|Barber|Pro|||
2027-10-14|2027-10-16|SVRA|Barber|Sprint|||
2027-10-14|2027-10-17|Rush|Barber|Sprint||National Rd 7, finale, with Racing America|
2027-10-15|2027-10-15|David Murry|Road Atlanta|HST||Limited attendance, $1,799|
2027-10-15|2027-10-17|NASA|MSR Cresson|Sprint+HST|||Texas
2027-10-15|2027-10-17|NASA|Ozarks|Sprint||Regional championships|MidAmerica
2027-10-15|2027-10-17|NASA|NCM|Sprint+Enduro+HST||Final Lap, TREC 4-hour; crossover|Great Lakes/Mid-South
2027-10-15|2027-10-17|WRL|Sebring|Enduro||Eastern Championship finale|
2027-10-16|2027-10-17|Champcar|Pocono|Enduro||Tricky Triangle Enduro|
2027-10-16|2027-10-17|Lemons|NHMS|Enduro|||
2027-10-16|2027-10-17|NASA|Firebird|Sprint+HST||Firebird East|Arizona
2027-10-16|2027-10-17|NASA|Buttonwillow|Sprint+HST||Crossover (Circuit layout)|SoCal/NorCal
2027-10-16|2027-10-17|SCCA Regional|Watkins Glen|Sprint||Fun One Regional|Finger Lakes
2027-10-16|2027-10-17|FARA|Homestead|Sprint||Hankook 300|
2027-10-16|2027-10-17|Rush|Homestead|Sprint||FARA East Coast Rd 6, at FARA Hankook 300|
2027-10-16|2027-10-17|NASA|VIR|Sprint+HST||OktoberFast, Full Course; Fri open track|Mid-Atlantic
2027-10-16|2027-10-17|Hooked On Driving|Sonoma|HST||Ghouls and Gears|
2027-10-17|2027-10-23|SCCA Runoffs|Road Atlanta|Sprint||National Championship Runoffs|
2027-10-22|2027-10-24|Carrera Cup NA|COTA|Pro||With F1, United States Grand Prix; season finale|
2027-10-22|2027-10-24|F1|COTA|Pro|||
2027-10-22|2027-10-24|INEX Legends|Hallett|Sprint||Legend Car Road Course World Finals (COMMA LP class races it too)|
2027-10-22|2027-10-24|MassTuning|Watkins Glen|HST|||
2027-10-22|2027-10-24|BMW CCA|CTMP|Sprint||Trillium Chapter, NAC points, CanAm Challenge|
2027-10-23|2027-10-24|Champcar|Road America|Enduro||Landjager Cup|
2027-10-23|2027-10-24|Lemons|Summit Point|Enduro|||
2027-10-29|2027-10-31|NA Formula|Thunderhill|Pro|||
2027-10-29|2027-10-31|SCCA Regional|Sebring|Sprint||Test day and Regional|Central Florida
2027-10-29|2027-10-31|SVRA|Thunderhill|Sprint|||
2027-10-29|2027-10-31|Trans Am West|Thunderhill|Pro||Doubleheader|
2027-10-29|2027-10-31|Rush|Thunderhill|Sprint||West Coast Rd 4, with Racing America|
2027-10-29|2027-10-31|Chin|Ozarks|HST||Fri open track for skilled drivers|
2027-10-29|2027-10-30|BMW CCA|Summit Point|HST||Time trial on the Main circuit, National Capital Chapter|
2027-10-29|2027-10-31|BMW CCA|Road Atlanta|Sprint||Peachtree Chapter, National points, Southern Challenge|
2027-10-30|2027-11-01|COMMA|Hallett|Sprint||Rd 7 The Legends of Hallett Hollow|
2027-10-30|2027-10-31|NASA|Ridge|Sprint+HST||Haunted Horsepower|Northwest
2027-11-03|2027-11-07|HSR|Daytona|Sprint||Classic 24 Hour and Daytona Historics|
2027-11-05|2027-11-07|NA Formula|Buttonwillow|Pro|||
2027-11-05|2027-11-07|NASA|NJMP|Sprint||Lightning, preliminary date|Northeast
2027-11-05|2027-11-07|NASA|CMP|Sprint+HST||Haunted Horsepower|Southeast
2027-11-05|2027-11-07|SCCA Majors+SCCA Regional|ECR|Sprint||Fall Sprints Majors; 2028 SWRRC regional points|Southern;Texas
2027-11-05|2027-11-07|SVRA|Buttonwillow|Sprint|||
2027-11-05|2027-11-07|Trans Am West|Buttonwillow|Pro||Doubleheader|
2027-11-05|2027-11-07|Rush|Buttonwillow|Sprint||West Coast Rd 5, finale, with Racing America|
2027-11-06|2027-11-07|Champcar|Ozarks|Enduro||Show-Me State Showdown|
2027-11-06|2027-11-07|Lemons|MSR Houston|Enduro|||
2027-11-06|2027-11-07|NASA|Attesa|Sprint+HST||Crossover|Arizona/SoCal
2027-11-06|2027-11-07|NASA|Sonoma|Sprint+HST||Double points, racing Saturday only|NorCal
2027-11-06|2027-11-07|Chin|Sebring|HST|||
2027-11-06|2027-11-07|NASA|Summit Point|HST||HPDE and TT only|Mid-Atlantic
2027-11-09|2027-11-10|MassTuning|NJMP|HST||Tue and Wed|
2027-11-11|2027-11-11|Hooked On Driving|Sonoma|HST||Salute to Speed|
2027-11-12|2027-11-14|ZRS|Daytona|Enduro||Season finale, with Ginetta Challenge|
2027-11-13|2027-11-14|Hooked On Driving|CMP|HST||Fall Festival|
2027-11-13|2027-11-14|Lemons|Sonoma|Enduro||Arse-Freeze-Apalooza|
2027-11-13|2027-11-14|Lucky Dog|Thunderhill|Enduro||1000 Miles of Thunderhill|
2027-11-13|2027-11-14|MassTuning|Thompson|HST|||
2027-11-13|2027-11-14|SCCA Regional|Buttonwillow|Sprint||November Regional|Cal Club
2027-11-13|2027-11-14|VDCA|Road Atlanta|Sprint|||
2027-11-13|2027-11-14|Chin|G2 Motorsports Park|HST|||
2027-11-15|2027-11-16|Chin|VIR|HST|||
2027-11-18|2027-11-20|F1|Las Vegas Strip|Pro|||
2027-11-19|2027-11-21|NASA|ECR|Sprint+HST||Crossover|Texas/MidAmerica
2027-11-20|2027-11-21|Hooked On Driving|Hallett|HST||Sooner State Send-Off|
2027-11-20|2027-11-20|MassTuning|Lime Rock|HST|||
2027-11-27|2027-11-28|Hooked On Driving|VIR|HST||Friendsgiving Finale|
2027-11-27|2027-11-28|SCCA Regional|Sebring|Sprint||Regional|Central Florida
2027-11-27|2027-11-28|Chin|Road Atlanta|HST|||
2027-12-02|2027-12-03|WRL|COTA|Enduro||National Championship|
2027-12-03|2027-12-05|HSR|Sebring|Sprint||Pistons and Props|
2027-12-04|2027-12-05|Champcar|VIR|Enduro|8+7 hrs|National Championship|
2027-12-04|2027-12-04|NASA|Radford|Sprint+HST|||Arizona
2027-12-04|2027-12-05|NASA|Road Atlanta|Sprint+HST||Santa's Toy Run, crossover|Southeast/Florida
2027-12-04|2027-12-05|Chin|ECR|HST|||
2027-12-10|2027-12-12|VDCA|Roebling Road|Sprint||Season finale|
2027-12-10|2027-12-12|Chin|Sebring|HST||Fri open track for skilled drivers|
2027-12-10|2027-12-12|SCCA Regional|MSR Houston|Sprint||Chili Pepper Double Regional|Houston
2027-12-10|2027-12-12|BMW CCA|Roebling Road|Sprint||Tarheel Chapter, Premier, Southern Challenge, race school Dec 9-10|
2027-12-11|2027-12-12|Lemons|Road Atlanta|Enduro||Kim Harmon Scrotium 500|
2027-12-11|2027-12-12|Lucky Dog|Barber|Enduro||Dawgs on the Hunt|
2027-12-13|2027-12-14|David Murry|Daytona|HST||Limited attendance, $7,999|
2027-12-17|2027-12-19|FARA|Homestead|Sprint||Race of Champions, season finale|
2027-12-18|2027-12-19|Rush|Homestead|Sprint||FARA East Coast Rd 7, finale, at FARA Race of Champions|
2027-12-18|2027-12-19|Hooked On Driving|Thunderhill|HST||Ho-Ho-Horsepower, 3-Mile|
2027-12-30|2027-12-31|Champcar|Sebring|Enduro|24 hrs|Sebring 24-Hour|
`;
return {UPDATED,FAM,FULL,WAITING,TRACKS,DATA};
})();
