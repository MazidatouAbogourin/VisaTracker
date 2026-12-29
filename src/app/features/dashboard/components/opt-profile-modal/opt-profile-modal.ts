import { CommonModule } from '@angular/common';
import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideArrowRight, LucideBriefcaseBusiness, LucideBuilding, LucideGraduationCap, LucideInfo, LucideUserRound } from '@lucide/angular';

@Component({
  selector: 'app-opt-profile-modal',
  imports: [CommonModule, ReactiveFormsModule,  LucideGraduationCap, LucideUserRound, LucideBriefcaseBusiness, LucideBuilding, LucideInfo , LucideArrowRight],
  templateUrl: './opt-profile-modal.html',
  styleUrl: './opt-profile-modal.scss',
})
export class OptProfileModal {
  private fb = inject(FormBuilder);
  closeModal = output();
  saveProfile = output<any>();
  currentStep = signal(1);
  optProfileForm = this.fb.group({
    student: this.fb.group({
      degreeLevel : ['', Validators.required],
      degreeMajor: ['', Validators.required],
      cipCode: [''],
      university : ['', Validators.required],
      programEndDate: ['', Validators.required]

    }),
    opt: this.fb.group({
      optType: ['Post-Completion', Validators.required],
      applicationFillingdate : ['', Validators.required],
      dsoRecommendationDate: ['', Validators.required],
      requestedStartDate: ['', Validators.required],
      eadStartDate: ['', Validators.required],
      eadEndDate: ['', Validators.required]

    }),
     employment: this.fb.group({
      employmentStatus: ['Not Employed', Validators.required],
      employmentStartDate: [''],
      employerName: [''],
      notes: ['']
    }),

  });
  nextStep(){
    if(this.currentStep()<3){
      this.currentStep.update(curr=> curr+1);
    }
  }

  previousStep(){
    if(this.currentStep()>1){

      this.currentStep.update(curr=> curr-1);
    }
  }
  close():void{
    this.closeModal.emit();
  }
  onSubmit(){
    if(this.optProfileForm.invalid){
      this.optProfileForm.markAllAsTouched();
      return;

    }
    this.saveProfile.emit(this.optProfileForm.getRawValue());
  }
}
