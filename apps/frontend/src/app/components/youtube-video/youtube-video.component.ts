import { Component, inject } from '@angular/core';
import { ManagementBaseComponent } from '../../core/components/management-base/management-base.component';
import { Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-youtube-video',
  imports: [],
  templateUrl: './youtube-video.component.html',
  styleUrl: './youtube-video.component.scss',
})
export class YoutubeVideoComponent extends ManagementBaseComponent<{
  id: string;
  navigationId: string;
  title: string;
  url: string;
  sanitizedUrl?: SafeResourceUrl;
}> {

  constructor() { super(); }

  private readonly _sanitizer = inject(DomSanitizer);

  ngOnInit(): void {
    this._tableName = 'tutorial';
    this._formInputsConfiguration = {
      title: {
        type: 'text',
        alias: 'Title',
        value: '',
        validators: [Validators.required],
        order: 0
      },
      url: {
        type: 'text',
        alias: 'URL',
        value: '',
        validators: [Validators.required, Validators.pattern('^(https?:)?//[^\\s/$.?#].[^\\s]*$')],
        order: 1
      }
    }

    this._loadItems();
    
    setTimeout(() => {
      if (this._items.length === 0) {
        setTimeout(() => {
          this._items.forEach(item => {
            item.sanitizedUrl = this._sanitizer.bypassSecurityTrustResourceUrl(item.url);
          });
        }, 750);
      } 
      this._items.forEach(item => {
        item.sanitizedUrl = this._sanitizer.bypassSecurityTrustResourceUrl(item.url);
      });
    }, 750);
  }


}
