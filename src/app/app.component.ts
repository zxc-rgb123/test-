import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HttpClientService } from './@services/http-client.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  locationsData!: any;
  locationArray!:any;
  locationsData2!: any;
  info!:any;

  constructor(private HttpClientService: HttpClientService,) { }
  ngOnInit(): void {
    this.HttpClientService.getApi('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-74913F59-989F-4089-AB21-E825F1102735')
      .subscribe((res: any) => {
        this.locationsData = res.records.Locations[0];
        console.log(this.locationsData);
        this.locationsData2 =this.locationsData.Location
      })

}

 areaData(LocationData:any){
    this.locationArray = LocationData;
    this.info = '';
    console.log(this.locationArray)
  }
  infoData(ElementName:any){
    this.info = ElementName;
    console.log(this.info)
  }
}
