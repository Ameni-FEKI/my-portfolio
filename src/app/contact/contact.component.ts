import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [FormsModule, NgIf, TranslateModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly name = 'Houssem FEKI';
  readonly email = 'houssem.feki.dev@gmail.com';
  readonly phone = '+216 28 615 193';
  readonly github = 'https://github.com/houssemfekidev';
  readonly linkedin = 'https://www.linkedin.com/in/houssem-feki-26b213375';
  readonly instagram = '';
  readonly availability = 'Available for new projects';

  // Form states
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  isLoading = false;
  isSent = false;
  errorMessage = '';

  async onSubmit(event: Event) {
    event.preventDefault();
    this.isLoading = true;
    this.errorMessage = '';

    try {
      // Note: Replace these with your actual EmailJS credentials
      const serviceID = 'service_p18lmpn'; // Your Service ID
      const templateID = 'template_vc6ry1c'; // Your Template ID
      const publicKey = 'poWWb874hxsrCJdOh'; // Your Public Key

      const result = await emailjs.send(
        serviceID,
        templateID,
        {
          from_name: this.formData.name,
          reply_to: this.formData.email,
          subject: this.formData.subject,
          message: this.formData.message,
          to_name: 'Houssem FEKI',
        },
        publicKey
      );

      console.log('Email sent successfully!', result.text);
      this.isSent = true;
      this.formData = { name: '', email: '', subject: '', message: '' };

      // Reload page after 3 seconds so the user can see the success message
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    } catch (error) {
      console.error('Failed to send email:', error);
      this.errorMessage = 'Something went wrong. Please try again or email me directly.';
    } finally {
      this.isLoading = false;
    }
  }
}
