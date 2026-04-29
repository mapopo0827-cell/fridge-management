variable "bucket_name_prefix" {
  description = "Prefix for bucket name. Random suffix is appended."
  type        = string
}

variable "project" {
  description = "Project identifier used for tags."
  type        = string
}

variable "environment" {
  description = "Environment identifier used for tags."
  type        = string
}