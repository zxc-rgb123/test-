import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class HttpClientService {
  // httpClient = inject(HttpClient);
  constructor(private httpClient: HttpClient) { }
  //撈取、讀取
  getApi(url: string) {
    return this.httpClient.get(url)
  }
  //新增
  postApi(url: string, data: any) {
    return this.httpClient.post(url, data)
  }
  //修改
  putApi(url: string, data: any) {
    return this.httpClient.put(url, data)
  }
  //刪除
  delApi(url: string) {
    return this.httpClient.delete(url)
  }
}
