// SFC Garage track calendar data. Edit dates here; the calendar and home page read this file.
// Event line format: start|end|series|track|type|format|note|region  (dates YYYY-MM-DD; no pipes or backticks in fields)
window.SFC=(function(){
const UPDATED="Nov 29, 2026";
const FAM=[["IMSA",["WeatherTech","Pilot Challenge","VP Racing Challenge","Carrera Cup NA","Super Trofeo NA","Mustang Challenge","MX-5 Cup","McLaren Trophy"]],
 ["SRO America",["GT World Challenge","GR Cup"]],
 ["Other pro",["Ferrari Challenge","Porsche Sprint Challenge"]],
 ["Endurance",["Champcar","Lucky Dog","WRL","Lemons","AER","ZRS"]],
 ["Sprint & club",["NASA","SCCA Hoosier","SCCA Majors","Gridlife","Local"]],
 ["HPDE & coaching",["Chin","David Murry","MAX"]]];
const FULL={"WeatherTech":"WeatherTech SportsCar Championship","Pilot Challenge":"Michelin Pilot Challenge","VP Racing Challenge":"VP Racing SportsCar Challenge","Carrera Cup NA":"Porsche Carrera Cup North America","Super Trofeo NA":"Lamborghini Super Trofeo North America","Mustang Challenge":"Mustang Challenge North America","MX-5 Cup":"Mazda MX-5 Cup","McLaren Trophy":"McLaren Trophy America","GT World Challenge":"GT World Challenge America","GR Cup":"Toyota GR Cup","Ferrari Challenge":"Ferrari Challenge North America","Porsche Sprint Challenge":"Porsche Sprint Challenge North America","SCCA Hoosier":"SCCA Hoosier Super Tour","SCCA Majors":"SCCA U.S. Majors Tour","Lemons":"24 Hours of Lemons","WRL":"World Racing League","Local":"Local club event"};
const WAITING=[["NASA","2027 regional calendars not posted yet"],["AER","2027 calendar not posted yet"],["ZRS","2027 calendar not posted yet"],["MAX","2027 dates not posted yet"],["David Murry","2027 dates not posted yet"],["Local (Hallett)","Only COMMA and HMRC rounds through June posted so far"],["Chin","Only Watkins Glen 2027 dates posted so far"],["Super Trofeo NA","Round 6 and the World Final still TBA"],["Gridlife","Special Stage at Road Atlanta (May) has no dates yet"],["MX-5 Cup","March round venue TBA"],["McLaren Trophy","Miami (F1) date TBA"]];
const TRACKS={"AMP":[34.4331,-84.1765,"GA"],"Arlington":[32.7473,-97.0945,"TX"],"Attesa":[32.8123,-111.8277,"AZ"],"Autobahn":[41.4552,-88.1194,"IL"],"Barber":[33.5329,-86.6202,"AL"],"Blackhawk Farms":[42.4879,-89.1167,"IL"],"Brainerd":[46.4178,-94.2849,"MN"],"Burt Brothers":[40.5849,-112.3734,"UT"],"Buttonwillow":[35.4895,-119.5446,"CA"],"CMP":[34.4882,-80.5961,"SC"],"COTA":[30.1331,-97.6403,"TX"],"CTMP":[44.055,-78.6795,"ON"],"Chuckwalla":[33.7542,-115.32,"CA"],"Connellsville":[39.959,-79.6573,"PA"],"Daytona":[29.1921,-81.0678,"FL"],"Detroit":[42.3309,-83.0359,"MI"],"Dominion":[38.1388,-77.5046,"VA"],"ECR":[33.364,-97.4259,"TX"],"Gingerman":[42.4063,-86.1417,"MI"],"Grattan":[43.093,-85.388,"MI"],"Hallett":[36.2179,-96.5896,"OK"],"Harris Hill":[29.9205,-97.8746,"TX"],"High Plains":[39.736,-103.8929,"CO"],"Homestead":[25.4535,-80.4093,"FL"],"Indy":[39.7904,-86.2337,"IN"],"Laguna Seca":[36.5879,-121.7549,"CA"],"Lime Rock":[41.9291,-73.3893,"CT"],"Long Beach":[33.7631,-118.1862,"CA"],"MSR Cresson":[32.524,-97.6166,"TX"],"MSR Houston":[29.2779,-95.4235,"TX"],"Miami":[25.9581,-80.2389,"FL"],"Mid-Ohio":[40.6892,-82.6361,"OH"],"NCM":[37.0006,-86.3684,"KY"],"NHMS":[43.3627,-71.4606,"NH"],"NJMP":[39.359,-75.0615,"NJ"],"NOLA":[29.8871,-90.1968,"LA"],"Ozarks":[38.268,-92.893,"MO"],"Pacific Raceway":[47.3234,-122.1522,"WA"],"Pocono":[41.0611,-75.5084,"PA"],"Portland":[45.5968,-122.6867,"OR"],"Pueblo":[38.3021,-104.6766,"CO"],"Ridge":[47.2539,-123.1957,"WA"],"Road America":[43.8056,-87.9917,"WI"],"Road Atlanta":[34.1523,-83.8148,"GA"],"Roebling Road":[32.1684,-81.322,"GA"],"Sebring":[27.4501,-81.3534,"FL"],"Sonoma":[38.161,-122.4547,"CA"],"Summit Point":[39.242,-77.9733,"WV"],"Thermal":[33.64,-116.165,"CA"],"Thompson":[41.9808,-71.8269,"CT"],"Thunderhill":[39.5385,-122.3319,"CA"],"VIR":[36.568,-79.2092,"VA"],"Watkins Glen":[42.3412,-76.9285,"NY"],"World Wide Tech":[38.6508,-90.1353,"IL"]};
const DATA=`# start|end|series|track|type|format|note|region
2026-11-28|2026-11-29|Chin|Road Atlanta|HST|||
2026-12-03|2026-12-03|MAX|COTA|HST|||
2026-12-04|2026-12-06|WRL|COTA|Enduro|||
2026-12-05|2026-12-06|Champcar|VIR|Enduro|8+7 hrs|National Championship|
2026-12-05|2026-12-06|Lemons|Sonoma|Enduro|||
2026-12-05|2026-12-06|NASA|Road Atlanta|Sprint|||Southeast
2026-12-11|2026-12-11|Chin|Sebring|HST||Open track, skilled drivers|
2026-12-12|2026-12-13|Chin|Sebring|HST||Chin season finale|
2026-12-12|2026-12-13|Lemons|Road Atlanta|Enduro||Kim Harmon Scrotium 500|
2026-12-12|2026-12-13|Lucky Dog|Barber|Enduro|6.5+7.5 hrs|Dawgs on the Hunt|
2026-12-14|2026-12-15|David Murry|Daytona|HST|||
2026-12-29|2026-12-31|Champcar|COTA|Enduro|8+8 hrs|Lone Star Double Down|
2027-01-08|2027-01-10|SCCA Hoosier|Sebring|Sprint|||Southeast
2027-01-16|2027-01-17|SCCA Majors|Homestead|Sprint|||Southeast
2027-01-22|2027-01-24|WeatherTech|Daytona|Pro||Roar Before the 24 (test)|
2027-01-22|2027-01-24|Mustang Challenge|Daytona|Pro||Roar weekend|
2027-01-22|2027-01-24|MX-5 Cup|Daytona|Pro||Roar weekend|
2027-01-23|2027-01-24|Lucky Dog|Laguna Seca|Enduro||Hair of the Dawg (lottery entry)|
2027-01-23|2027-01-24|SCCA Majors|MSR Cresson|Sprint|||Southern
2027-01-27|2027-01-29|Pilot Challenge|Daytona|Pro|4 hrs||
2027-01-27|2027-01-29|Carrera Cup NA|Daytona|Pro||Series debut at Daytona|
2027-01-28|2027-01-31|WeatherTech|Daytona|Pro|24 hrs|Rolex 24 at Daytona|
2027-01-30|2027-01-31|Lemons|Barber|Enduro|||
2027-02-05|2027-02-07|WRL|ECR|Enduro||Season opener|
2027-02-05|2027-02-06|Champcar|Road Atlanta|Enduro|14 hrs|Road Atlanta 14-Hour|
2027-02-12|2027-02-13|Lucky Dog|Sonoma|Enduro|||
2027-02-13|2027-02-14|SCCA Majors|Attesa|Sprint|||Western
2027-02-20|2027-02-21|SCCA Hoosier|Buttonwillow|Sprint|||Western
2027-02-26|2027-02-28|WRL|Barber|Enduro|||
2027-02-26|2027-02-28|VP Racing Challenge|Sebring|Pro|2 hrs||
2027-02-26|2027-02-28|Porsche Sprint Challenge|Sebring|Pro||Plus 100-min Endurance Challenge race|
2027-03-05|2027-03-07|SCCA Hoosier|Road Atlanta|Sprint|||Southeast
2027-03-06|2027-03-07|Lucky Dog|CMP|Enduro||Every Dawg Has Its Day|
2027-03-06|2027-03-07|Champcar|Hallett|Enduro|8+7 hrs|Oklahoma 8+7; Friday test day by HMRC|
2027-03-10|2027-03-15|Ferrari Challenge|Thermal|Pro||Season opener|
2027-03-12|2027-03-14|Local|Hallett|Sprint||COMMA Race Weekend Rd 1, plus HMRC High Speed Touring Rd 1|
2027-03-13|2027-03-14|Champcar|Dominion|Enduro|8+7 hrs|Old Dominion 8+7|
2027-03-17|2027-03-19|Pilot Challenge|Sebring|Pro|2 hrs||
2027-03-17|2027-03-19|Carrera Cup NA|Sebring|Pro|||
2027-03-17|2027-03-19|Super Trofeo NA|Sebring|Pro||Temerario Super Trofeo debut|
2027-03-17|2027-03-20|WeatherTech|Sebring|Pro|12 hrs|75th Twelve Hours of Sebring|
2027-03-17|2027-03-20|Mustang Challenge|Sebring|Pro|||
2027-03-19|2027-03-21|GR Cup|Arlington|Pro||With IndyCar, Grand Prix of Arlington|
2027-03-20|2027-03-21|Lucky Dog|Harris Hill|Enduro||New for 2027|
2027-03-20|2027-03-21|Lemons|NOLA|Enduro|||
2027-03-26|2027-03-28|SCCA Hoosier|ECR|Sprint||Spring Fling, with test day|Southern
2027-03-26|2027-03-28|Porsche Sprint Challenge|Sonoma|Pro|||
2027-04-02|2027-04-04|GT World Challenge|Sonoma|Pro|3 hrs|SRO weekend, with GT America and GT4 America|
2027-04-02|2027-04-04|GR Cup|Sonoma|Pro|||
2027-04-02|2027-04-04|WRL|Thunderhill|Enduro|25 hrs|25 Hours of Thunderhill, with GRIDLIFE|
2027-04-02|2027-04-04|Gridlife|Thunderhill|Sprint||GRIDLIFE Thunderhill, season opener|
2027-04-02|2027-04-04|SCCA Hoosier|VIR|Sprint||With test day; dual conference|Northeast
2027-04-02|2027-04-04|VP Racing Challenge|Barber|Pro|2 hrs|With IndyCar|
2027-04-02|2027-04-04|McLaren Trophy|Barber|Pro||With IndyCar|
2027-04-03|2027-04-03|Champcar|Daytona|Enduro|14 hrs|Daytona 14-Hour|
2027-04-08|2027-04-11|Ferrari Challenge|Sonoma|Pro|||
2027-04-09|2027-04-11|Porsche Sprint Challenge|Laguna Seca|Pro||Series first at Laguna Seca|
2027-04-09|2027-04-11|Local|Hallett|Sprint||COMMA Race Weekend Rd 2, plus HMRC High Speed Touring Rd 2|
2027-04-10|2027-04-11|Lemons|Mid-Ohio|Enduro|||
2027-04-10|2027-04-11|SCCA Majors|World Wide Tech|Sprint|||Mid-States
2027-04-16|2027-04-17|WeatherTech|Long Beach|Pro|100 min|GTP and GTD only|
2027-04-16|2027-04-18|Carrera Cup NA|Long Beach|Pro||With IndyCar and IMSA|
2027-04-16|2027-04-18|Gridlife|CMP|Sprint||GRIDLIFE South Carolina|
2027-04-17|2027-04-18|Lemons|Sonoma|Enduro||Sears Pointless|
2027-04-17|2027-04-18|SCCA Majors|Summit Point|Sprint|||Northeast
2027-04-17|2027-04-18|Champcar|Gingerman|Enduro||Cookie Cutter Classic|
2027-04-24|2027-04-25|SCCA Hoosier|Hallett|Sprint||Green Country Grand Prix; dual conference|Mid-States
2027-04-24|2027-04-25|SCCA Majors|Sonoma|Sprint|||Western
2027-04-24|2027-04-25|Lemons|CMP|Enduro||Lemons Block Party|
2027-04-24|2027-04-25|Lucky Dog|Ridge|Enduro||Podium the Ridge|
2027-04-30|2027-05-02|WeatherTech|Laguna Seca|Pro|2h 40m||
2027-04-30|2027-05-02|Mustang Challenge|Laguna Seca|Pro|||
2027-04-30|2027-05-02|MX-5 Cup|Laguna Seca|Pro|||
2027-04-30|2027-05-02|Super Trofeo NA|Laguna Seca|Pro|||
2027-04-30|2027-05-02|WRL|Road America|Enduro|||
2027-04-30|2027-05-02|Carrera Cup NA|Miami|Pro||With F1, Miami Grand Prix|
2027-05-01|2027-05-02|Lemons|Pacific Raceway|Enduro|||
2027-05-01|2027-05-02|SCCA Majors|NJMP|Sprint|||Northeast
2027-05-01|2027-05-02|SCCA Majors|Blackhawk Farms|Sprint|||Northern
2027-05-01|2027-05-02|Champcar|NOLA|Enduro||Big Easy Enduro|
2027-05-07|2027-05-09|GT World Challenge|COTA|Pro|8 hrs|Texas 8 Hour (Intercontinental GT Challenge)|
2027-05-07|2027-05-09|GR Cup|COTA|Pro|||
2027-05-08|2027-05-09|Lemons|Road America|Enduro|||
2027-05-08|2027-05-09|SCCA Hoosier|Portland|Sprint|||Western
2027-05-14|2027-05-16|SCCA Hoosier|Mid-Ohio|Sprint|||Northern
2027-05-15|2027-05-16|Lucky Dog|AMP|Enduro||Who Let the Dawgs Out!|
2027-05-15|2027-05-16|Champcar|Harris Hill|Enduro||Harris Hill Spring Double|
2027-05-17|2027-05-18|Chin|Watkins Glen|HST|||
2027-05-20|2027-05-23|Ferrari Challenge|COTA|Pro|||
2027-05-21|2027-05-23|GT World Challenge|Watkins Glen|Pro|3 hrs|SRO's return to the Glen|
2027-05-21|2027-05-23|GR Cup|Watkins Glen|Pro||First GR Cup visit to the Glen|
2027-05-21|2027-05-23|Porsche Sprint Challenge|Barber|Pro|||
2027-05-22|2027-05-23|Lemons|Hallett|Enduro||Lemons Hallettosis; Friday test day by HMRC|
2027-05-22|2027-05-23|Lucky Dog|Buttonwillow|Enduro||Doggone Buttonwillow|
2027-05-22|2027-05-23|SCCA Majors|Pueblo|Sprint|||Mid-States
2027-05-28|2027-05-30|Local|Hallett|Sprint||COMMA Race Weekend Rd 3, plus HMRC High Speed Touring Rd 3|
2027-05-29|2027-05-30|Lemons|Thunderhill|Enduro|25 hrs|The 25:01|
2027-05-29|2027-05-30|SCCA Majors|CMP|Sprint|||Southeast
2027-05-29|2027-05-30|SCCA Majors|MSR Houston|Sprint|||Southern
2027-05-29|2027-05-30|SCCA Majors|Pacific Raceway|Sprint|||Western
2027-05-29|2027-05-30|Champcar|Watkins Glen|Enduro||Watkins Glen Double 7|
2027-06-04|2027-06-05|WeatherTech|Detroit|Pro|100 min|GTP and GTD Pro only|
2027-06-04|2027-06-05|WRL|Daytona|Enduro|14 hrs|Finishes under the lights|
2027-06-04|2027-06-06|Gridlife|Gingerman|Sprint||GRIDLIFE Midwest Festival|
2027-06-05|2027-06-06|Lemons|NJMP|Enduro|||
2027-06-11|2027-06-13|Pilot Challenge|Mid-Ohio|Pro|4 hrs|Pilot Challenge headline event|
2027-06-11|2027-06-13|VP Racing Challenge|Mid-Ohio|Pro|2 hrs||
2027-06-11|2027-06-13|SCCA Hoosier|Road America|Sprint||June Sprints|Northern
2027-06-11|2027-06-13|Porsche Sprint Challenge|VIR|Pro|||
2027-06-12|2027-06-13|Lucky Dog|Brainerd|Enduro||New for 2027|
2027-06-12|2027-06-13|Lemons|High Plains|Enduro|||
2027-06-12|2027-06-13|Champcar|Autobahn|Enduro||Joliet Grand Prix|
2027-06-18|2027-06-20|GT World Challenge|Road Atlanta|Pro|3 hrs||
2027-06-18|2027-06-20|GR Cup|Road Atlanta|Pro|||
2027-06-18|2027-06-20|SCCA Hoosier|Watkins Glen|Sprint|||Northeast
2027-06-24|2027-06-25|Pilot Challenge|Watkins Glen|Pro|2 hrs||
2027-06-24|2027-06-26|McLaren Trophy|Watkins Glen|Pro|||
2027-06-24|2027-06-26|Super Trofeo NA|Watkins Glen|Pro|||
2027-06-24|2027-06-27|WeatherTech|Watkins Glen|Pro|6 hrs|Sahlen's Six Hours of The Glen|
2027-06-24|2027-06-27|MX-5 Cup|Road America|Pro||With IndyCar, XPEL Grand Prix|
2027-06-24|2027-06-27|Ferrari Challenge|CTMP|Pro|||
2027-06-25|2027-06-26|Lucky Dog|VIR|Enduro||VIRginia is for Lucky Dawg Lovers|
2027-06-25|2027-06-27|Local|Hallett|Sprint||COMMA Race Weekend Rd 4|
2027-06-26|2027-06-27|SCCA Majors|Connellsville|Sprint||Pending government approval|Northeast
2027-06-26|2027-06-27|SCCA Majors|Roebling Road|Sprint|||Southeast
2027-07-02|2027-07-04|VP Racing Challenge|Watkins Glen|Pro|3 hrs||
2027-07-02|2027-07-04|Porsche Sprint Challenge|Watkins Glen|Pro||Plus 100-min Endurance Challenge race|
2027-07-03|2027-07-04|SCCA Majors|High Plains|Sprint|||Mid-States
2027-07-05|2027-07-06|Chin|Watkins Glen|HST|||
2027-07-08|2027-07-10|Pilot Challenge|CTMP|Pro|2 hrs||
2027-07-09|2027-07-11|WeatherTech|CTMP|Pro|2h 40m|LMP2, GTD Pro and GTD|
2027-07-09|2027-07-11|MX-5 Cup|CTMP|Pro|||
2027-07-09|2027-07-10|SCCA Majors|Thompson|Sprint|||Northeast
2027-07-10|2027-07-11|SCCA Majors|Ozarks|Sprint|||Mid-States
2027-07-10|2027-07-11|Champcar|High Plains|Enduro||Mile High Mayhem|
2027-07-15|2027-07-19|Ferrari Challenge|Indy|Pro|||
2027-07-17|2027-07-18|Lemons|Autobahn|Enduro|||
2027-07-17|2027-07-18|SCCA Majors|Gingerman|Sprint|||Northern
2027-07-23|2027-07-25|WRL|Road Atlanta|Enduro|||
2027-07-23|2027-07-25|Gridlife|Watkins Glen|Sprint||Summer Apex, with Mustang Cup USA|
2027-07-23|2027-07-24|Champcar|Lime Rock|Enduro||New England Enduro (Fri/Sat)|
2027-07-24|2027-07-25|Lucky Dog|Portland|Enduro|||
2027-07-24|2027-07-25|SCCA Majors|Road America|Sprint|||Northern
2027-07-28|2027-07-29|Chin|Watkins Glen|HST|||
2027-07-31|2027-08-01|Champcar|VIR|Enduro||VIR Full Course|
2027-08-05|2027-08-08|WeatherTech|Road America|Pro|6 hrs|Moved a week later from Jul 29–Aug 1|
2027-08-05|2027-08-08|Pilot Challenge|Road America|Pro|2 hrs|Moved with the IMSA weekend|
2027-08-05|2027-08-07|Carrera Cup NA|Road America|Pro||Moved with the IMSA weekend from Jul 28–31|
2027-08-05|2027-08-07|Super Trofeo NA|Road America|Pro|||
2027-08-06|2027-08-08|Porsche Sprint Challenge|Road America|Pro||Plus 4-hour Endurance Challenge race|
2027-08-07|2027-08-08|Lemons|Thompson|Enduro|||
2027-08-13|2027-08-15|VP Racing Challenge|Road America|Pro|2 hrs||
2027-08-20|2027-08-21|Pilot Challenge|VIR|Pro|2 hrs||
2027-08-20|2027-08-22|WeatherTech|VIR|Pro|2h 40m|GTD Pro and GTD only|
2027-08-20|2027-08-22|Mustang Challenge|VIR|Pro|||
2027-08-20|2027-08-22|MX-5 Cup|VIR|Pro|||
2027-08-20|2027-08-22|McLaren Trophy|VIR|Pro|||
2027-08-20|2027-08-22|WRL|Watkins Glen|Enduro|||
2027-08-20|2027-08-21|Gridlife|Lime Rock|Sprint||Circuit Legends|
2027-08-21|2027-08-22|Lucky Dog|Road Atlanta|Enduro||New for 2027|
2027-08-21|2027-08-22|SCCA Majors|Grattan|Sprint|||Northern
2027-08-21|2027-08-22|SCCA Majors|High Plains|Sprint|||Mid-States
2027-08-21|2027-08-21|Champcar|Thompson|Enduro|14 hrs|Thompson 14-Hour|
2027-08-26|2027-08-29|Ferrari Challenge|Watkins Glen|Pro|||
2027-08-27|2027-08-29|GT World Challenge|Road America|Pro|3 hrs||
2027-08-27|2027-08-29|GR Cup|Road America|Pro|||
2027-08-28|2027-08-30|SCCA Hoosier|Barber|Sprint||Season finale, Sat–Mon; Majors Tour list shows Aug 27–29|Southeast
2027-08-28|2027-08-29|Lemons|Pacific Raceway|Enduro|||
2027-09-03|2027-09-05|Champcar|Mid-Ohio|Enduro||Ohio Grand Prix|
2027-09-04|2027-09-05|Lemons|Gingerman|Enduro|||
2027-09-06|2027-09-07|Chin|Watkins Glen|HST||Labor Day at the Glen|
2027-09-10|2027-09-12|GT World Challenge|Barber|Pro|3 hrs||
2027-09-10|2027-09-12|Gridlife|VIR|Sprint||GRIDLIFE Virginia Festival, first visit to VIR|
2027-09-10|2027-09-12|Mustang Challenge|COTA|Pro||With WEC Lone Star Le Mans|
2027-09-10|2027-09-12|McLaren Trophy|COTA|Pro||With WEC Lone Star Le Mans|
2027-09-10|2027-09-12|VP Racing Challenge|Road Atlanta|Pro|3 hrs||
2027-09-10|2027-09-12|Porsche Sprint Challenge|Road Atlanta|Pro||Plus 100-min Endurance Challenge race|
2027-09-10|2027-09-12|Lucky Dog|Ridge|Enduro||DawgFest|
2027-09-11|2027-09-12|Lemons|High Plains|Enduro|24 hrs|High Plains Drifter|
2027-09-17|2027-09-18|Pilot Challenge|Indy|Pro|2 hrs||
2027-09-17|2027-09-19|WeatherTech|Indy|Pro|2h 40m|Battle on the Bricks|
2027-09-17|2027-09-19|MX-5 Cup|Indy|Pro||Season finale|
2027-09-17|2027-09-19|Super Trofeo NA|Indy|Pro|||
2027-09-17|2027-09-19|WRL|Burt Brothers|Enduro||Western Championship finale|
2027-09-18|2027-09-19|Lemons|NCM|Enduro|||
2027-09-18|2027-09-18|Champcar|Sebring|Enduro|14 hrs|Sebring 14-Hour|
2027-09-23|2027-09-25|Pilot Challenge|Lime Rock|Pro|2 hrs|Northeast Grand Prix headline event|
2027-09-23|2027-09-25|VP Racing Challenge|Lime Rock|Pro|90 min|Season finale|
2027-09-25|2027-09-26|Lucky Dog|CMP|Enduro|||
2027-09-25|2027-09-26|SCCA Majors|MSR Cresson|Sprint|||Southern
2027-09-25|2027-09-26|Champcar|Harris Hill|Enduro||Harris Hill Fall Double|
2027-09-29|2027-09-30|Chin|Watkins Glen|HST|||
2027-10-01|2027-10-03|GT World Challenge|Indy|Pro|3 hrs|SRO season finale|
2027-10-01|2027-10-03|GR Cup|Indy|Pro||Season finale|
2027-10-02|2027-10-03|Lemons|Buttonwillow|Enduro|||
2027-10-06|2027-10-08|Pilot Challenge|Road Atlanta|Pro|2 hrs|Season finale|
2027-10-06|2027-10-08|Carrera Cup NA|Road Atlanta|Pro|||
2027-10-06|2027-10-08|Mustang Challenge|Road Atlanta|Pro||Season finale|
2027-10-06|2027-10-09|WeatherTech|Road Atlanta|Pro|10 hrs|30th Petit Le Mans|
2027-10-08|2027-10-10|Gridlife|Road America|Sprint||Late Apex Festival, season finale|
2027-10-09|2027-10-10|Lucky Dog|Chuckwalla|Enduro|||
2027-10-15|2027-10-17|WRL|Sebring|Enduro||Eastern Championship finale|
2027-10-16|2027-10-17|Lemons|NHMS|Enduro|||
2027-10-16|2027-10-17|Champcar|Pocono|Enduro||Tricky Triangle Enduro|
2027-10-22|2027-10-24|Carrera Cup NA|COTA|Pro||With F1, United States Grand Prix; season finale|
2027-10-23|2027-10-24|Lemons|Summit Point|Enduro|||
2027-10-23|2027-10-24|Champcar|Road America|Enduro||Landjager Cup|
2027-11-06|2027-11-07|Lemons|MSR Houston|Enduro|||
2027-11-06|2027-11-07|Champcar|Ozarks|Enduro||Show-Me State Showdown|
2027-11-13|2027-11-14|Lemons|Sonoma|Enduro||Arse-Freeze-Apalooza|
2027-11-13|2027-11-14|Lucky Dog|Thunderhill|Enduro||1000 Miles of Thunderhill|
2027-12-02|2027-12-03|WRL|COTA|Enduro||National Championship|
2027-12-04|2027-12-05|Champcar|VIR|Enduro|8+7 hrs|National Championship|
2027-12-11|2027-12-12|Lemons|Road Atlanta|Enduro||Kim Harmon Scrotium 500|
2027-12-11|2027-12-12|Lucky Dog|Barber|Enduro||Dawgs on the Hunt|
2027-12-30|2027-12-31|Champcar|Sebring|Enduro|24 hrs|Sebring 24-Hour|`;
return {UPDATED,FAM,FULL,WAITING,TRACKS,DATA};
})();
