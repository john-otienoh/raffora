from django import forms

from .models import Invitation, Membership, Organisation


class OrganisationForm(forms.ModelForm):
    owner_email = forms.EmailField(help_text="The first owner receives the invitation immediately.")

    class Meta:
        model = Organisation
        fields = ["name", "contact_email", "contact_phone"]


class StatusReasonForm(forms.Form):
    reason = forms.CharField(widget=forms.Textarea, required=False)


class InvitationForm(forms.ModelForm):
    class Meta:
        model = Invitation
        fields = ["email", "role"]

    def clean_role(self):
        role = self.cleaned_data["role"]
        if role == Membership.Role.OWNER:
            raise forms.ValidationError("Use the platform owner invitation flow.")
        if role not in {
            Membership.Role.DESK,
            Membership.Role.OPERATOR,
            Membership.Role.VERIFIER,
        }:
            raise forms.ValidationError("Company users can only invite desk, operator, or verifier staff.")
        return role
